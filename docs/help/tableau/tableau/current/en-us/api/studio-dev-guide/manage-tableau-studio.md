---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f094e90c91bc555649696d12bc33a1feac6aba63f73794eedf557dc64b43e21d
title: Manage Tableau Studio
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/studio-dev-guide/manage-tableau-studio.md
canonical_url: https://help.tableau.com/current/api/studio-dev-guide/en-us/manage-tableau-studio.html
source_site: help.tableau.com
content_type: documentation
content_hash: 43c93a7434dd066559d00e4f59307bdfdae21c42a1cb8a5fb707b008dccc3350
description: Developer documentation for Tableau Studio
---
# Manage Tableau Studio

  

#### On This Page

Control how Tableau Agent updates. You can turn off automatic updates, or pin Tableau Agent to a specific version.

## Turn off automatic updates

Go to **Help** → **Manage Tableau Agent Updates…** → **Updates** and turn off **Automatically update Tableau Agent**.

## Pin a version

A pin overrides the auto-update setting and restricts Tableau Agent to the specified version. Replace `0.32.14` with the compatible version you want. Quit Tableau Desktop before changing the pin, then reopen it.

These commands are for Tableau Desktop 2026.3.

### macOS (Terminal)

**Pin:**

```
defaults write com.tableau.Tableau-2026.3 TabAgentActivation.PinnedVersion -string "0.32.14"
```

**Remove the pin:**

```
defaults delete com.tableau.Tableau-2026.3 TabAgentActivation.PinnedVersion
```

### Windows (Command Prompt)

**Pin:**

```
reg add "HKCU\Software\Tableau\Tableau 2026.3\TabAgentActivation" /v PinnedVersion /t REG_SZ /d 0.32.14 /f
```

**Remove the pin:**

```
reg delete "HKCU\Software\Tableau\Tableau 2026.3\TabAgentActivation" /v PinnedVersion /f
```

After you remove the pin, Tableau Agent follows the saved auto-update setting again.

Use `HKLM` instead of `HKCU` for managing the version pin for the entire machine.

## Turn off automatic updates from the command line

Quit Tableau Desktop before you change this setting, then reopen it.

### macOS (Terminal)

```
defaults write com.tableau.Tableau-2026.3 TabAgentApplicationUpdateMetadata.AutoUpdateEnabled -int 0
```

### Windows (Command Prompt)

```
reg add "HKCU\Software\Tableau\Tableau 2026.3\TabAgentApplicationUpdateMetadata" /v AutoUpdateEnabled /t REG_DWORD /d 0 /f
```