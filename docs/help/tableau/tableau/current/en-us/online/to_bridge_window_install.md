---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f402aebe3cdef1030003e75542a2992cee80133322c0b749b1c67afe7bb9418b
title: Install the Windows Client
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_bridge_window_install.md
canonical_url: https://help.tableau.com/current/online/en-us/to_bridge_window_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff74f786ad2fd1e6b59ac3bfc915f7625b92b1029e0b9043ef3c891beafda272
description: Install and upgrade the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Install the Windows Client

For Windows installations Tableau recommends installing the Bridge client on a dedicated machine behind your firewall so that it doesn’t compete with resources from other applications. Only one client can be installed on a machine.

### Bridge client requirements

The following are the admin and access requirements for the Bridge client.

- The Bridge client UI is required to perform interactive login to Tableau Cloud.
- A _User profile_ on the boot drive for storing the contents of `My Tableau Bridge Repository.`
- The login user must be, or the equivalent of, the local admin of the machine to run Bridge client in Service mode.
- Access to the OS vault specific to the current login user for storing:
    - Online server login tokens specific to the current login user of the Windows session.
    - Data connection credentials (simple login info) for Remote extract requests.

### System recommendations

Bridge is available for the Windows operating system. You can also install the client on a virtual machine. For more information about which versions of Windows are supported and other recommendations, review [Plan Your Bridge Deployment](https://help.tableau.com/current/online/en-us/to_bridge_scale.htm)

## Install Bridge

Follow the procedure below to install a Windows Bridge client. You don’t need a Tableau product key to install or use the client.

1. Download the installer from the [Downloads](https://www.tableau.com/support/releases/bridge) page on the Tableau website. We recommend downloading the latest version listed on the page to take advantage of the latest security and feature updates.
2. Run the installer. You can install the client using a shared Windows service account.
    
    The account that is used to run the client is the account that is logged into Windows at the time of configuration.
    
    If the client is set up with an individual local user account, you can't change the account to a shared service account without reinstalling Bridge. To change the account, uninstall Bridge as the current user, sign into the shared service account, then reinstall and configure Bridge.
    
    For Service mode, the Windows user account must be a member of the local Administrators group on the machine. In addition, to refresh file-based data sources, the account must have domain access to the network shared drive where the file data is hosted.
3. When prompted, accept the license agreement to continue.
4. (Optional) Customize the installation by clicking Customize. You can change any of the following options:
    
    - **Install location:** You can specify a different location to install the client. Unless the Windows administrator has explicitly changed the user's default profile settings, the TEMP directories and user profiles will reside on the system drive (e.g., C:), even if the Bridge Client is installed on a separate drive (e.g., D:). This is an important consideration for hard disk capacity and performance planning. For more information, see [Disk space planning for Windows](https://help.tableau.com/current/online/en-us/to_bridge_scale.htm#disk-windows).
    - **Create a desktop shortcut:** Clear the check box if you don't want to automatically create a desktop shortcut for Bridge.
    - **Create a Start menu shortcut:** Clear the check box if you don't want to automatically add a shortcut for Bridge to the Start menu
    - **Enable error reporting:** If Bridge has a problem and closes unexpectedly, crash dump files and logs are generated and sent to Tableau. To turn off this option, clear this check box during installation. You can also turn off this option (or back on) in the client after installation. For more information, see [Error reports](#error_reports).
5. Click Install to begin the client installation.

After the client is installed, you can start the client by double-clicking the Bridge shortcut on your desktop or from Tableau Desktop (if it's installed on the same machine as Bridge).

### About My Tableau Bridge Repository

As part of the Bridge installation, a folder called **My Tableau Bridge Repository** is created on the machine where the client is installed. This repository folder contains critical subfolders, such as **Logs** and **Configuration**, that Bridge needs to operate properly.

The repository folder is created under the Documents folder: _\\Users\\<user>\\Documents\\My Tableau Bridge Repository_.

**Important:** We strongly recommend that you don’t change the folder that Bridge uses as its repository.

## Upgrade Bridge

Staying current with the latest version of Bridge ensures you can leverage new features, security updates, and performance fixes. Depending on your environment and redundancy needs, choose one of the three upgrade methods below.

### Method 1: Parallel Upgrade (Recommended)

Use this method for pools with a single Bridge client when you need to minimize downtime and ensure a fallback state. This involves installing the new version on separate hardware.

**To perform a parallel upgrade:**

1. **Install the new client**: Install the latest Tableau Bridge client on a new machine (refer to the [Install Bridge](https://help.tableau.com/current/online/en-us/to_bridge_install.htm) section).
2. **Join the Pool**: Add this new client to the same pool as your existing client. (See [Configure Pools](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm)).
3. **Stop the old client**: On the old machine, stop the Bridge client:

- If running in **Service mode**: Change the mode to **Application** in the lower-left corner to ensure the service stops completely.
- Select **Settings** > **Exit**.

1. **Validate**: Monitor the health of your Bridge jobs to ensure the new client is stable.
2. **Decommission**: Once stability is confirmed, remove the old client from the pool:

- Open the pool settings in Tableau Cloud, identify the old machine, and click **Delete**.

- **Cleanup**: Wait for the extract refresh timeout period to elapse (default is 24 hours) before decommissioning or repurposing the old hardware.

### Method 2: Upgrading a Pool with Multiple Clients

If your pool already contains multiple active clients, the pool's inherent redundancy allows you to upgrade in place without additional hardware.

**To upgrade safely:**

1. **Upgrade one client**: Select one machine in the pool and follow the **Non-parallel upgrade** steps below.
2. **Isolate for testing**: Once the first client is upgraded and back online, temporarily stop the other (older) clients in the pool to force jobs through the new version.

**Note:** To stop them, switch from **Service** to **Application** mode, then select **Settings** > **Exit**.

1. **Monitor**: Validate the health of the Bridge jobs on the upgraded client.
2. **Complete the pool**: Once stability is confirmed, repeat the upgrade process on the remaining machines in the pool.

### Method 3: Non-parallel Upgrade (Single Machine)

If you cannot use separate hardware and must upgrade on the existing machine, follow these steps.

**Warning:** Bridge jobs will not run during this process, and you will not have a side-by-side comparison for stability.

**To upgrade on a single machine**:

1. **Exit the current client**: \* If running in **Service mode**, switch to **Application** mode first to stop the background service.

- Select **Settings** > **Exit**.

1. **Install the update**: Run the installer for the new Tableau Bridge version. It will overwrite the existing version while maintaining your configuration.
2. **Restart**: After installation, the client will start automatically. If you previously used **Service mode**, switch the toggle back to **Service**.

### Post-Upgrade Verification

Regardless of the method used, always verify the following after an upgrade:

- **Mode**: Ensure the client is in the correct mode (Service vs. Application).
- **Status**: Confirm the client shows "Connected" and "Ready" in the Bridge interface.
- **Timeouts**: For removed clients, refer to your [dataSourceRefreshSettings](https://help.tableau.com/current/online/en-us/to_sync_change_computer_site.htm) if you have customized the default 24-hour timeout.

## Error reports

You can help improve Bridge by automatically sending error reports to Tableau. Error reports are composed of crash dump files that are sent to Tableau when the Bridge client has to close unexpectedly (crash). These files are used by Tableau to identify and address issues that can cause the client to close unexpectedly.

**Important:** Turn off this option if your data is subject to any privacy regulations.

### What's in an error report

The encrypted package is made up of the following files: crash and core dump files and manifest files related to the crash.

The files can contain data that include:

- Machine-specific information. For example: hardware, operating system, domain, and so on.
- Snapshot of the memory contents at the time of the crash. For example: which data sources had extracts refreshed, which data sources had live queries, and so on.
- Information that Bridge was processing at the time of the crash, including customer-identifiable information that might be used to correct the error. For example: who is using Bridge with which site, the name of the client that the user is signed in to, and so on.

For more information about how Tableau treats sensitive information, see the [Tableau privacy policy](https://www.tableau.com/privacy) on the Tableau website.

### Configure automatic error reporting

You can configure Bridge to send error reports automatically in one of two places: During the client installation process or after installation directly in the client.

#### Enable the automatic error reporting option during client installation

During installation, the option to automatically send error reports from the client is selected by default. However, you can remove the selection.

![A Tableau Bridge installation screen with options to create desktop shortcuts and enable error reporting.](/tableau/current/en-us/online/en-us/Img/bridge_installer_error_reporting_WOdriver.png)

#### Disable the automatic error reporting option in the client

If you decided to use the default setting during the installation process and decide later on that you don't want to allow error reports to be sent automatically, you can modify the option from the client menu.

![The Tableau Bridge settings menu providing the option to send error reports.](/tableau/current/en-us/online/en-us/Img/bridge_send_error_reports.png)

## Install Bridge from the command line

You can install the Bridge client from the command line if you're a local administrator on the machine.

### General command line syntax

The syntax for running the Bridge installer from the command line is the following:

`tableauBridge<installer_name>.exe /option1 /option2 PROPERTY1 PROPERTY2`

A few notes about the syntax:

- The `tableau<installer_name>.exe` file is the client installer for the product and version you're installing.
- The options specify how the installation process should run. For example, whether it should display output while installing and whether it should create log files.
- The properties settings specify configuration settings that the installer should make during the installation process.

#### Example installer command

The following example shows an installer command with some options and property settings.

`TableauBridge-20232.23.0611.2007-x64.exe/quiet /passive ACCEPTEULA=1`

You must run the command from the directory where the .exe file is located or specify a full path to the location of the .exe file on the machine. Don’t run the installer from a shared directory on your network. Instead, download the .exe file to a directory on the machine where you want to install the client.

### Installer options and properties

You can specify one or more options in the command line for the installer.

#### Installer options

A couple of notes about the options: 

- Each option is prefixed with a slash (/).
- Options must come before properties.

<table class="simple-table"><colgroup><col style="width: 25%;"> <col></colgroup><tbody><tr><th>Option</th><th>Description</th></tr><tr><td><code>quiet</code></td><td>Run the installer without messages (status or installation progress) and without requiring user interaction. The client doesn't launch after installation is complete.</td></tr><tr><td><code>passive</code></td><td>Run the installer and display dialog boxes and installation status. Doesn’t prompt the user for input. The client launches after installation is complete.</td></tr><tr><td><code>norestart</code></td><td>Suppress any attempts to restart. By default, the installer prompts you before restart unless you run the installer in quiet mode.</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>Log installation information to the specified path and file. Specify the path and file name, such as <code>/log "c:\logs\logfile.txt"</code>. The default log file is the system <code>%TEMP%</code> directory.</td></tr><tr><td><code>repair</code></td><td>Run the installer to repair an existing installation of Bridge.</td></tr><tr><td><code>h</code></td><td>Help—lists options and properties for the installer.</td></tr></tbody></table>

#### Installer properties

You can also include one or more properties in the command line for the installer.

Some notes about the properties:

- All of these properties can be used for the initial installation of the client. They can't be used to update any settings after initial installation.
- Property names are case-sensitive.
- There are no spaces on either side of the equal sign.
- Each property set is delimited with a space.
- Properties must go after options.

<table class="simple-table" style="width: 100%;">
                    <colgroup><col title="1" style="width: 22%;">
                    <col title="2" style="width: 40%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Property</th>
                            <th>Description</th>
                            <th>Value</th>
                        </tr>
                        <tr>
                            <td><code>ACCEPTEULA</code>
                            </td>
                            <td>Accept the End User License Agreement (EULA). If you don't set this option to <code>1</code>, Bridge can’t be installed using quiet mode.</td>
                            <td>1=Accept <br>0=Don't accept (default)</td>
                        </tr>
                        <tr>
                            <td><code>CRASHDUMP</code>
                            </td>
                            <td> You can set this option to "1" to help improve Bridge by sending error reports to Tableau automatically when the client crashes.  For more information, see <a href="#error_reports" class="xref">Error reports</a>.</td>
                            <td>
                        1=Yes (default)<br>0=No
                        
      </td>
                        </tr>
                        <tr>
                            <td><code>DESKTOPSHORTCUT</code>
                            </td>
                            <td>Create a desktop shortcut.</td>
                            <td>1=Yes (default) <br>0=No</td>
                        </tr>
                        <tr>
                            <td><code>DRIVERDIR</code>
                            </td>
                            <td>
                       Specify an  installation directory (other than the default) for the database drivers. This option creates the directory and creates an entry in the HKEY_LOCAL_MACHINE\ registry. The default location for drivers is C:\Program Files\Tableau\Drivers.
                        </td>
                            <td>A path such as <code>D:\Drivers</code></td>
                        </tr>
                        <tr>
                            <td><code>INSTALLDIR</code>
                            </td>
                            <td>
                                <p>Specify an installation directory other than the default.</p>
                                <p>If you specify a custom directory for the installation location and plan to install future  releases  to this same location, you  must specify a version-specific subfolder to install to. Otherwise, you must uninstall the previous version first.</p>
                                <p>Side-by-side installations of multiple versions in the same subdirectory isn’t supported.</p>
                            </td>
                            <td>A path such as <code>D:\Software\Tableau Bridge</code>. </td>
                        </tr>
                        <tr>
                            <td><code>SKIPAPPLICATIONLAUNCH</code>
                            </td>
                            <td> You can set this option to "1" to prevent the new application from opening automatically when the installation process is complete. This option applies to manual installation. This option doesn't apply to quiet installations because Tableau Bridge doesn't open automatically when using that option.</td>
                            <td>1=Yes  <br>0=No (default)</td>
                        </tr>
                        <tr>
                            <td><code>STARTMENUSHORTCUT</code>
                            </td>
                            <td>Create a Tableau Bridge entry on the Windows Start menu.</td>
                            <td>1=Yes (default) <br>0=No</td>
                        </tr>
                    </tbody>
                </table>

## Uninstall Bridge

Although it's not necessary to uninstall previous versions of the Bridge client when installing a newer version, you can uninstall Bridge 2018.2 and later if you no longer need it on your machine.

The primary method for uninstalling the client is through the Windows Control Panel.

Alternatively, you can use the following procedure to uninstall Bridge from the command line.

1. Open the Command Prompt as an administrator.
2. In the location where the .exe was installed, run the following command:
    
    `tableau<installer_name>.exe /uninstall /quiet`