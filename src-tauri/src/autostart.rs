//! APP-04: HKCU Run entry with `--hidden`. Plain registry calls instead of
//! tauri-plugin-autostart: antivirus heuristics (Kaspersky) block that plugin's build script.

use windows::core::{w, PCWSTR};
use windows::Win32::Foundation::ERROR_FILE_NOT_FOUND;
use windows::Win32::System::Registry::{
    RegDeleteKeyValueW, RegGetValueW, RegSetKeyValueW, HKEY_CURRENT_USER, REG_SZ,
    RRF_RT_REG_BINARY, RRF_RT_REG_SZ,
};

const RUN: PCWSTR = w!("Software\\Microsoft\\Windows\\CurrentVersion\\Run");
/// Task Manager's "Startup apps" switch: first byte 3 = disabled by the user.
const APPROVED: PCWSTR =
    w!("Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\StartupApproved\\Run");
const NAME: PCWSTR = w!("Chistovik");

pub fn is_enabled() -> bool {
    let exists = unsafe {
        RegGetValueW(
            HKEY_CURRENT_USER,
            RUN,
            NAME,
            RRF_RT_REG_SZ,
            None,
            None,
            None,
        )
    }
    .is_ok();
    let mut flags = [0u8; 12];
    let mut size = flags.len() as u32;
    let read = unsafe {
        RegGetValueW(
            HKEY_CURRENT_USER,
            APPROVED,
            NAME,
            RRF_RT_REG_BINARY,
            None,
            Some(flags.as_mut_ptr().cast()),
            Some(&mut size),
        )
    };
    exists && !(read.is_ok() && flags[0] & 1 == 1)
}

pub fn set(enabled: bool) -> Result<(), String> {
    if !enabled {
        let rc = unsafe { RegDeleteKeyValueW(HKEY_CURRENT_USER, RUN, NAME) };
        return if rc.is_ok() || rc == ERROR_FILE_NOT_FOUND {
            Ok(())
        } else {
            Err(format!("registry error {}", rc.0))
        };
    }
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    let cmd = format!("\"{}\" {}", exe.display(), crate::HIDDEN_ARG);
    let data: Vec<u16> = cmd.encode_utf16().chain(Some(0)).collect();
    let rc = unsafe {
        RegSetKeyValueW(
            HKEY_CURRENT_USER,
            RUN,
            NAME,
            REG_SZ.0,
            Some(data.as_ptr().cast()),
            (data.len() * 2) as u32,
        )
    };
    if rc.is_err() {
        return Err(format!("registry error {}", rc.0));
    }
    // Clear a "disabled" mark left in Task Manager, otherwise Windows would skip the entry.
    let _ = unsafe { RegDeleteKeyValueW(HKEY_CURRENT_USER, APPROVED, NAME) };
    Ok(())
}
