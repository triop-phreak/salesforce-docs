---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c53a83108da8b83577ad929bdfa11269cb1af93f6c96e1413e0899b81d000ff1
title: Uninstall Salesforce CLI or Plugins
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-uninstall.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-uninstall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7900baecb3e146d5d309fee728985dafe746328570bad27b1e86a0f42970bac7
products:
  - Salesforce Platform
---

# Uninstall Salesforce CLI or Plugins

Uninstalling Salesforce CLI removes it entirely from your computer.

The method to uninstall Salesforce CLI differs depending on whether you used an operating-specific installer or npm. You must therefore know how you installed before you can uninstall. See [Determine How You Installed Salesforce CLI](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-update-cli.md#determine-how-you-installed-salesforce-cli) for more information.

## You Installed on macOS or Linux Using the Installers or TAR Files

Enter all these commands in a terminal to remove Salesforce CLI. The commands uninstall both `sfdx` (v7) and `sf` (v1 and v2).

```nolang
sudo rm -rf /usr/local/sfdx
sudo rm -rf /usr/local/lib/sfdx
sudo rm -rf /usr/local/bin/sfdx
sudo rm -rf ~/.local/share/sfdx ~/.config/sfdx ~/.cache/sfdx
sudo rm -rf ~/Library/Caches/sfdx
sudo rm -rf /usr/local/sf
sudo rm -rf /usr/local/bin/sf
sudo rm -rf ~/.local/share/sf ~/.config/sf ~/.cache/sf
sudo rm -rf ~/Library/Caches/sf
```

## You Installed on Windows Using the Installer

These steps uninstall both `sfdx` (v7) and `sf` (v1 and v2):

1.  Select **Start \> Control Panel \> Programs \> Programs and Features**.
2.  Select **@salesforce/cli**, and click **Uninstall**.
3.  Inside your home directory, delete these two directories:

    - `.config\sfdx`
    - `.config\sf`

If Salesforce CLI is still installed, delete these directories:

- `%LOCALAPPDATA%\sfdx`
- `%LOCALAPPDATA%\sf`

## You Installed Using npm

1.  To uninstall `sfdx` (v7), run this `npm` command from a terminal or command prompt:

    ```nolang
    npm uninstall sfdx-cli --global
    ```

    To uninstall `sf` (v1 or v2), run this command:

    ```nolang
    npm uninstall @salesforce/cli --global
    ```

2.  Inside your home directory, delete these two directories.

    - `Library/Caches/sfdx` (On Windows: `Library\Caches\sfdx`)
    - `Library/Caches/sf` (On Windows: `Library\Caches\sf`)

## Remove Authorization and Log Files

After uninstalling Salesforce CLI, your computer still has data specific to your CLI usage, such as log files and authorization information about the orgs you’ve logged into or created. Retaining these files is useful if you later reinstall Salesforce CLI, because you don’t have to reauthorize these orgs and you can view your old logs. But if you want to remove these files too, run these commands.

On macOS or Linux:

```nolang
sudo rm -rf ~/.sfdx
sudo rm -rf ~/.sf
```

On Windows, delete these directories in your home directory:

- `.sfdx`
- `.sf`

## Uninstall a Plugin

Use the `plugins:uninstall` command to uninstall a plugin you’ve previously installed.

Let’s say, for example, that you previously installed a specific version of the `auth` plugin, but now you want to go back to the latest version. Uninstalling the plugin takes you back to the core version that’s bundled with the CLI. Enter this command from a terminal or Windows command prompt:

```nolang
sf plugins:uninstall auth
```

If the plugin is standalone and not bundled with the CLI, then uninstalling it removes it from Salesforce CLI.
