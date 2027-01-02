---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e1a4dc5860ea1fcbfe47cc0b757d2771278b7574c0c504e2e1b1226b0442c61
title: Install Salesforce CLI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-install-cli.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-install-cli.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 573439420d48bef1da861ed507f50e038329af3a71a367edbbcb1346b5a64b13
products:
  - Salesforce Platform
---

# Install Salesforce CLI

Install Salesforce CLI on your computer using operating system-specific artifacts, such as `.pkg` on macOS, TAR files, or with `npm`.

Choose one method to install on your computer. For example, don’t install on macOs with both a `.pkg` file and `npm`. Installing it both ways can lead to confusing path issues on your computer, sometimes without an explicit error and thus difficult to diagnose.

- **[Install the CLI on macOS](#install-the-cli-on-macos)**


    Install Salesforce CLI on macOS with a .pkg file.

- **[Install the CLI on Windows](#install-the-cli-on-windows)**


    Install Salesforce CLI on Windows with an .exe file.

- **[Install the CLI with a TAR File](#install-the-cli-with-a-tar-file)**


    Salesforce CLI distributes TAR files that you can install on all supported operating systems.

- **[Install the CLI with npm](#install-the-cli-with-npm)**


    If you've installed Node.js on your computer, you can use `npm` to install Salesforce CLI. This method lets you install Salesforce CLI from the command line and can be especially useful for continuous integration (CI) use cases.

- **[Install Older Versions of Salesforce CLI](#install-older-versions-of-salesforce-cli)**


    We recommend that you always use the latest version or release candidate of Salesforce CLI. However, we also understand that sometimes you want an older version of the CLI.

- **[Verify Your Installation and Get Version Information](#verify-your-installation-and-get-version-information)**


    To ensure that you’ve installed Salesforce CLI correctly, run these commands to view the version and list of available commands.

## Install the CLI on macOS

Install Salesforce CLI on macOS with a .pkg file.

1.  Open the [Salesforce CLI download page](https://developer.salesforce.com/tools/salesforcecli) in your browser.

2.  Under **macOS**, click the download link that applies to the processor of your macOS computer.

    For example, if your processor is Apple Silicon, click **Download for macOS (Apple Silicon)**, which downloads an `sf-arm64.pkg` file.

3.  Run the `.pkg` file, such as double-clicking it from Finder, and answer all the prompts.

4.  After the installation completes, restart your Terminal windows or IDEs to make sure Salesforce CLI is available.

**See Also**

- [Verify Your Installation and Get Version Information](#verify-your-installation-and-get-version-information)
- [Disable Automatic Update of the CLI](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-disable-autoupdate.md)

## Install the CLI on Windows

Install Salesforce CLI on Windows with an .exe file.

1.  Open the [Salesforce CLI download page](https://developer.salesforce.com/tools/salesforcecli) in your browser.

2.  Under **Windows**, click the download link that applies to the architecture of your Windows computer.

    For example, if you're using a 64-bit version of the Windows operating system that's built for the x86-64 architecture, click **Download for Windows x64**, which downloads an `sf-x64.exe` file.

3.  Run the `.exe` file, such as double-clicking it from Windows Explorer, and answer all the prompts.

    (Optional) In the Choose Components window, if you want Microsoft Defender Antivirus to exclude the installed Salesforce CLI files when it scans, select **Add %LOCALAPPDATA%\\sf to Windows Defender exclusions**.

    This option is initially deselected because we want the default Windows installation to be more secure. But excluding the CLI files from the antivirus scans improves the performance of Salesforce CLI, which is why we give you the option. Use with care.

4.  After the installation completes, close and then restart all your your command prompts, PowerShell windows, and IDEs to make sure Salesforce CLI is available.

**warning:** Salesforce CLI works best within the native Windows command prompt (cmd.exe) and the Microsoft Windows PowerShell. We don’t recommend using Salesforce CLI with a Linux terminal emulator, such as Windows 10 Subsystem for Linux, cygwin, or MinGW, because support for bugs is limited.

**See Also**

- [Verify Your Installation and Get Version Information](#verify-your-installation-and-get-version-information)
- [Disable Automatic Update of the CLI](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-disable-autoupdate.md)

## Install the CLI with a TAR File

Salesforce CLI distributes TAR files that you can install on all supported operating systems.

Use this table to find the unversioned URLs for the TAR file (.tar.gz or .tar.xz ) for your operating system. When we release a new version of Salesforce CLI every week, we also update these URLs so they point to the most up-to-date version. Unversioned URLs are especially useful for CI use cases. The table also includes manifest URLs that show the versioned URL for each file.

| Operating System | Tar Files                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Manifest                                                                                                                                                                                                                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Linux            | [sf-linux-x64.tar.gz](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-linux-x64.tar.gz), [sf-linux-x64.tar.xz](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-linux-x64.tar.xz), [sf-linux-arm64.tar.gz](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-linux-arm64.tar.gz), or [sf-linux-arm64.tar.xz](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-linux-arm64.tar.xz)                                                                 | [sf-linux-x64-buildmanifest](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-linux-x64-buildmanifest) or [sf-linux-arm64-buildmanifest](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-linux-arm64-buildmanifest)                                 |
| macOS            | [sf-darwin-x64.tar.gz (Intel CPU)](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-darwin-x64.tar.gz), [sf-darwin-x64.tar.xz (Intel CPU)](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-darwin-x64.tar.xz), [sf-darwin-arm64.tar.gz (Apple Silicon)](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-darwin-arm64.tar.gz), or [sf-darwin-arm64.tar.xz (Apple Silicon)](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-darwin-arm64.tar.xz) | [sf-darwin-x64-buildmanifest (Intel CPU)](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-darwin-x64-buildmanifest) or [sf-darwin-arm64-buildmanifest (Apple Silicon)](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-darwin-arm64-buildmanifest) |
| Windows          | [sf-win32-x64.tar.gz](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-win32-x64.tar.gz) or [sf-win32-x64.tar.xz](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-win32-x64.tar.xz)                                                                                                                                                                                                                                                                                                                    | [sf-win32-x64-buildmanifest](https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-win32-x64-buildmanifest)                                                                                                                                                                          |

**important:** We highly recommended that you [use the installers](https://developer.salesforce.com/tools/salesforcecli) or `npm` to install Salesforce CLI on Windows. If, however, you decide to use the Windows TAR files, you must first install a separate program, such as 7Zip, to extract the file contents.

In these examples it’s assumed that you’re installing Salesforce CLI on Linux and in the `cli/sf` subdirectory of your home directory.

1.  Open a terminal window.

2.  Download one of these TAR files. Alternatively, run `wget` in the terminal to get a TAR file.

    ```nolang
    wget https://developer.salesforce.com/media/salesforce-cli/sf/channels/stable/sf-linux-x64.tar.xz
    ```

3.  Create the directory where you want to install Salesforce CLI.

    ```nolang
    mkdir -p ~/cli/sf
    ```

4.  Unpack the contents for your TAR file:

    ```nolang
    tar xJf sf-linux-x64.tar.xz -C ~/cli/sf --strip-components 1
    ```

    `-C` unpacks the contents in the ~/cli/sf directory, while `--strip-components 1` removes the root path component.

    **note:** This example shows just one possible set of flags for the `tar` command on Linux. For other options on your operating system, refer to the `tar` documentation.

5.  Update your PATH environment variable to include the Salesforce CLI bin directory. For example, to set it for your current terminal session:

    ```nolang
    export PATH=~/cli/sf/bin:$PATH
    ```

    To update your PATH permanently, add the appropriate entry to your shell’s configuration file. For example, if you use the Bash shell, add this line to your ~/.bashrc or ~/.bash_profile file:

    ```nolang
    PATH=~/cli/sf/bin:$PATH
    ```

**See Also**

- [Verify Your Installation and Get Version Information](#verify-your-installation-and-get-version-information)
- [Disable Automatic Update of the CLI](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-disable-autoupdate.md)

## Install the CLI with `npm`

If you've installed Node.js on your computer, you can use `npm` to install Salesforce CLI. This method lets you install Salesforce CLI from the command line and can be especially useful for continuous integration (CI) use cases.

This installation method is a good option if you don’t have administrator permissions on your workstation, or if group policy blocks CLI installation and updates. Installing Salesforce CLI with `npm` doesn’t require root permissions.

1.  Open a terminal (macOS and Linux) or command prompt (Windows).

2.  Ensure that the long-term support (Active LTS) version of Node.js is installed on your computer. To install the LTS version, go to [https://nodejs.org/en/download/](https://nodejs.org/en/download/). The minimum supported Node.js version is defined in the `engines` field of the Salesforce CLI [package.json](https://github.com/salesforcecli/cli/blob/main/package.json). To check your version number, run this command from the terminal or command prompt:

    ```nolang
    node --version
    ```

3.  To install Salesforce CLI, run this command.

    ```nolang
    npm install @salesforce/cli --global
    ```

    If you receive a permission error when installing Salesforce CLI using `npm` macOS or Linux, we don’t recommend using `sudo`. See [Fixing npm permissions](https://docs.npmjs.com/getting-started/fixing-npm-permissions).

**See Also**

- [Verify Your Installation and Get Version Information](#verify-your-installation-and-get-version-information)
- [npm Documentation](https://docs.npmjs.com/getting-started/what-is-npm)

## Install Older Versions of Salesforce CLI

We recommend that you always use the latest version or release candidate of Salesforce CLI. However, we also understand that sometimes you want an older version of the CLI.

### Installers

If you installed Salesforce CLI with the installers, update to an older version with the `--version` flag. For example, to update to version `2.0.1`, run this command in a terminal (macOS and Linux) or command prompt (Windows).

```nolang
sf update --version 2.0.1
```

Use the `--available` flag to list all available older versions to which you can update. The output also shows whether you already have a local copy or if it must be downloaded.

```nolang
sf update --available
```

Use `--interactive` to choose a version interactively.

Use this command to return to the current version.

```nolang
sf update stable
```

### npm

To update to an older version of Salesforce CLI using `npm`, specify the version using`@VERSION` after the `@salesforce/cli` package name. For example, to update to version `2.0.1`, run this command in a terminal (macOS and Linux) or command prompt (Windows).

```nolang
npm install @salesforce/cli@2.0.1 --global
```

To return to the current version, run this command.

```nolang
npm install @salesforce/cli --global
```

See the [Salesforce CLI npmjs.com](https://www.npmjs.com/package/@salesforce/cli?activeTab=versions) page for a list of all versions. We keep all old versions of the [@salesforce/cli](https://www.npmjs.com/package/@salesforce/cli) and [sfdx-cli](https://www.npmjs.com/package/sfdx-cli) (deprecated) npm packages.

### TAR Files

We publish JSON files that list the download URLs for recent versions of the installers and TAR files for each supported operating system. We continually add new versions to the lists; versions remain on the list for 20 weeks. We keep the TAR and installer files themselves for 40 weeks minimum.

#### sf (v2)

| Operating System         | File Type | TAR Compression Type | Link to JSON File                                                                                                            |
| ------------------------ | --------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Linux ARM (Deprecated)   | TAR       | `gz`                 | [sf-linux-arm-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-linux-arm-tar-gz.json)       |
| Linux ARM (Deprecated)   | TAR       | `xz`                 | [sf-linux-arm-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-linux-arm-tar-xz.json)       |
| Linux 64                 | TAR       | `gz`                 | [sf-linux-x64-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-linux-x64-tar-gz.json)       |
| Linux 64                 | TAR       | `xz`                 | [sf-linux-x64-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-linux-x64-tar-xz.json)       |
| Windows 64               | TAR       | `gz`                 | [sf-win32-x64-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-win32-x64-tar-gz.json)       |
| Windows 64               | TAR       | `xz`                 | [sf-win32-x64-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-win32-x64-tar-xz.json)       |
| Windows x86 (Deprecated) | TAR       | `gz`                 | [sf-win32-x86-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-win32-x86-tar-gz.json)       |
| Windows x86 (Deprecated) | TAR       | `xz`                 | [sf-win32-x86-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-win32-x86-tar-xz.json)       |
| macOS (Intel CPU)        | TAR       | `gz`                 | [sf-darwin-x64-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-darwin-x64-tar-gz.json)     |
| macOS (Intel CPU)        | TAR       | `xz`                 | [sf-darwin-x64-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-darwin-x64-tar-xz.json)     |
| macOS (Apple Silicon)    | TAR       | `gz`                 | [sf-darwin-arm64-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-darwin-arm64-tar-gz.json) |
| macOS (Apple Silicon)    | TAR       | `xz`                 | [sf-darwin-arm64-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-darwin-arm64-tar-xz.json) |
| Windows 64               | Installer |                      | [sf-x64-exe.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-x64-exe.json)                         |
| Windows x86              | Installer |                      | [sf-x86-exe.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-x86-exe.json)                         |
| macOS (Intel CPU)        | Installer |                      | [sf-x64-pkg.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-x64-pkg.json)                         |
| macOS (Apple Silicon)    | Installer |                      | [sf-arm64-pkg.json](https://developer.salesforce.com/media/salesforce-cli/sf/versions/sf-arm64-pkg.json)                     |

#### sfdx (v7) - Deprecated

**note:** As of July 12, 2023, we no longer update `sfdx` (v7). We keep these old versions for historical reasons only.

| Operating System      | File Type | TAR Compression Type | Link to JSON File                                                                                                                  |
| --------------------- | --------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Linux ARM             | TAR       | `gz`                 | [sfdx-linux-arm-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-linux-arm-tar-gz.json)       |
| Linux ARM             | TAR       | `xz`                 | [sfdx-linux-arm-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-linux-arm-tar-xz.json)       |
| Linux 64              | TAR       | `gz`                 | [sfdx-linux-x64-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-linux-x64-tar-gz.json)       |
| Linux 64              | TAR       | `xz`                 | [sfdx-linux-x64-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-linux-x64-tar-xz.json)       |
| Windows 64            | TAR       | `gz`                 | [sfdx-win32-x64-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-win32-x64-tar-gz.json)       |
| Windows 64            | TAR       | `xz`                 | [sfdx-win32-x64-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-win32-x64-tar-xz.json)       |
| Windows x86           | TAR       | `gz`                 | [sfdx-win32-x86-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-win32-x86-tar-gz.json)       |
| Windows x86           | TAR       | `xz`                 | [sfdx-win32-x86-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-win32-x86-tar-xz.json)       |
| macOS (Intel CPU)     | TAR       | `gz`                 | [sfdx-darwin-x64-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-darwin-x64-tar-gz.json)     |
| macOS (Intel CPU)     | TAR       | `xz`                 | [sfdx-darwin-x64-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-darwin-x64-tar-xz.json)     |
| macOS (Apple Silicon) | TAR       | `gz`                 | [sfdx-darwin-arm64-tar-gz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-darwin-arm64-tar-gz.json) |
| macOS (Apple Silicon) | TAR       | `xz`                 | [sfdx-darwin-arm64-tar-xz.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-darwin-arm64-tar-xz.json) |
| Windows 64            | Installer |                      | [sfdx-x64-exe.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-x64-exe.json)                         |
| Windows x86           | Installer |                      | [sfdx-x86-exe.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-x86-exe.json)                         |
| macOS (Intel CPU)     | Installer |                      | [sfdx-x64-pkg.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-x64-pkg.json)                         |
| macOS (Apple Silicon) | Installer |                      | [sfdx-arm64-pkg.json](https://developer.salesforce.com/media/salesforce-cli/sfdx/versions/sfdx-arm64-pkg.json)                     |

## Verify Your Installation and Get Version Information

To ensure that you’ve installed Salesforce CLI correctly, run these commands to view the version and list of available commands.

1.  Open a terminal (macOS and Linux) or a command prompt (Windows) on your computer.

2.  To view the Salesforce CLI version that you’ve installed, run this command.

    ```nolang
    sf --version
    ```

    The command returns details about the version, such as this example output.

    ```nolang
    @salesforce/cli/2.128.5 darwin-arm64 node-v22.22.0
    ```

3.  To view the installed core plugins and their versions, run this command.

    ```nolang
    sf plugins --core
    ```

    The command displays information such as this sample output.

    ```nolang
    @oclif/plugin-autocomplete 3.2.41 (core)
    @oclif/plugin-commands 4.1.40 (core)
    @oclif/plugin-help 6.2.38 (core)
    @oclif/plugin-not-found 3.2.75 (core)
    @oclif/plugin-plugins 5.4.58 (core)
    @oclif/plugin-search 1.2.39 (core)
    @oclif/plugin-update 4.7.23 (core)
    @oclif/plugin-version 2.2.38 (core)
    @oclif/plugin-warn-if-update-available 3.1.55 (core)
    @oclif/plugin-which 3.2.44 (core)
    agent 1.32.4 (core)
    apex 3.9.13 (core)
    api 1.3.11 (core)
    auth 4.3.1 (core)
    data 4.0.80 (core)
    deploy-retrieve 3.24.16 (core)
    info 3.4.111 (core)
    limits 3.3.80 (core)
    marketplace 1.3.10 (core)
    org 5.9.72 (core)
    packaging 2.25.10 (core)
    schema 3.3.98 (core)
    settings 2.4.60 (core)
    sobject 1.4.86 (core)
    telemetry 3.8.3 (core)
    templates 56.10.7 (core)
    trust 3.7.114 (core)
    user 3.7.1 (core)

    Uninstalled JIT Plugins:
    code-analyzer 5.10.2
    community 3.3.48
    custom-metadata 3.3.84
    dev 2.5.2
    devops-center 1.2.27
    flow 1.0.5
    lightning-dev 6.2.16
    signups 2.6.56
    @salesforce/sfdx-plugin-lwc-test 1.2.1
    ```

4.  To view all available Salesforce CLI commands and a summary, run this command.

    ```nolang
    sf commands
    ```

5.  To display the release notes for the version of Salesforce CLI that’s currently installed on your computer, run this command.

    ```nolang
    sf whatsnew
    ```

**See Also**

- [Salesforce CLI Plugins](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-plugins-overview.md)
