---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79396da267b2c5ca9d0f7948757353dfa50ab1e89dae5fb37edc34bcae6ec657
title: Install From the User Interface
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/desktopdeploy/desktop_deploy_download_and_install.md
canonical_url: https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_download_and_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa89cd7bcff4a03be6b34884e5b8c02897aa5a052d279eeda16be6072b504004
description: Install Tableau Desktop, Prep Builder, or Public Edition from the user interface.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Skip to main content](#main-content)

# Install From the User Interface

The articles in this section describe how to install Tableau Desktop or Tableau Prep Builder from the user interface. Also included are instructions for installing Tableau Desktop Public Edition, which doesn't require activation.

For information about how to activate your product:

- From the command line, see [Install From the Command Line](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_automate.htm).
- From the user interface, see [Register and Activate from the User Interface](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_activate_license.htm)

**Note**: If you are upgrading, see [Upgrade Tableau Desktop and Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_upgrade.htm) for information about preparing for an upgrade.

During installation, Tableau configures default settings for your display language and repository location. If you want to change those settings you can do this after the install is complete. Tableau also enables certain features for you by default such as usage reporting or automated product updates (Tableau Desktop only). For information about how to turn off these features and more, see [Change Installation Settings after Installation](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm).

## Before you begin

- **Installers**:  For information about where to find and download the installers for Tableau Desktop, Tableau Desktop Public Edition, Tableau Prep Builder, and Tableau Reader, see [Where's the installer?](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_download.htm)
- **Compatibility with Server**: Tableau products are not always released at the same time. When installing a new version of Tableau Desktop, make sure it is compatible with Tableau Server. See [Finding and Resolving Compatibility Issues](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_compatibility.htm).
- **Install Tableau Desktop and Prep on the same computer**: Tableau Prep Builder is designed to work with Tableau Desktop. We recommende that you install Tableau Prep Builder on the same computer as Tableau Desktop.
- **Do not install Tableau Prep Builder on the same computer running Tableau Server**: Tableau Server Resource Manager (SRM) can't distinguish between Tableau Server protocol server process and Tableau Prep Builder protocol server process. If the computer resources are exhausted, SRM may terminate the protocol server process belonging to Tableau Prep Builder, which has no recovery mechanism.
- **Windows installer requirement**: If you're using a deployment tool that requires the Windows installer (`.msi` file) to install Tableau Desktop or Tableau Prep Builder, follow the instructions in [Extract and run the Windows (MSI) installer](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_automate.htm#msi) to extract the `.msi` file from the Tableau installer `.exe` file.

## Install Tableau Desktop

1. As an Administrator, log in to the computer where you are installing Tableau Desktop.
2. Depending on your operating system, do one of the following:
    
    - **For Windows**: Run the installer and follow the prompts.
    - **For Mac**: Open the Disk image file (.DMG) and double-click the installer package (.PKG) to start the installation.
    
    Drivers for many data sources are not installed automatically when you install Tableau Desktop. See [Database drivers](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_intro.htm#Data_source_drivers) for more information.
3. To enable or disable usage reporting complete the following steps for your operating system.
    
    This option allows us to gather usage pattern data to improve the product. For more information about this option and how to turn it off after installation, see [Turn off usage reporting](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#usage). For more information about the type of data we collect, see [Tableau Product Usage Data](https://www.tableau.com/product-usage-data).
    
    **Windows**
    
    - To opt out of providing usage data, select the Don't send product usage data check box.
    
    **Mac**
    
    - On the Installation Type step, in the bottom-left of the install wizard, click Customize. To opt out of sending product usage data, select the Don't send product usage data check box.
4. (Optional) On Windows, to customize the install, on the Install welcome screen, click Customize and change any of the following options:
    
    **Windows**
    
    ![A Tableau 2023.2 setup window is showing custom installation options.](/tableau/current/en-us/desktopdeploy/en-us/Img/desktop_deploy_install_win_23_2.png)
    
    - Install location: Specify a different location to install Tableau Desktop.
        
        **Important**: If you specify a custom directory for the install location and plan to install future releases to this same location, you need to specify a version specific sub-folder to install to. Otherwise you will need to uninstall the previous version first. Side-by-side installs of multiple versions in the same sub-directory is not supported.
    - **Create a desktop shortcut**: Clear the check box if you don't want to automatically create a desktop shortcut for Tableau.
    - **Create a Start menu shortcut**: Clear the check box if you don't want to automatically add a shortcut for Tableau to the Start menu.
    - Check for Tableau product updates: Clear the check box if you want to disable the product update feature. This feature checks for maintenance updates and installs them automatically. If you disable this option at install it also disables the menu option for users. For more information about the product update feature, see [Control Product Updates for Tableau Desktop](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_product_updates_admin.htm).
    
    **Mac**
    
    ![Tableau Deskop custom install package options for mac.](/tableau/current/en-us/desktopdeploy/en-us/Img/desktop_deploy_install_mac23_2.png)
    
    - Create a desktop shortcut: Select the check box to automatically create a desktop shortcut for Tableau Prep Builder.
    - Don't send product usage data Select the check box to opt out of sending product usage data.
    - Enable extensions Clear the check box to opt out of dashboard extensions to expand dashboard functionality with the help of web applications created by Tableau and third-party developers.
    - Enable network-enabled extensions Clear the check box to opt out of network-enabled dashboard extensions. Network-enabled dashboard extensions are extensions that run on web servers that can be located inside or outside of your local network.
    
    **Note**: Only the PostgreSQL driver is installed automatically. If you need other database drivers, you can install them from the [Driver Download](https://www.tableau.com/support/drivers) page. See [Database drivers](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_intro.htm#Data_source_drivers) for more information.
5. Click Install to begin installation. If you run into any difficulties, see [Troubleshoot Your Tableau Desktop or Tableau Prep Builder Installation](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_troubleshoot.htm).
6. For Windows environments, if you selected to add a start menu or desktop shortcut, you can start the product from the Start menu or Desktop. To start the product from the executable, go to the install directory (the default is: `C:\Program Files\Tableau\Tableau <_version_>\bin`) and select `tableau.exe`.

## Install Tableau Prep Builder

1. As an Administrator, log in to the computer where you are installing Tableau Prep Builder.
2. Depending on your operating system, do one of the following:
    
    - **For Windows**: Run the installer and follow the prompts.
    - **For Mac**: Open the Disk image file (.DMG), and then double-click the installer package (.PKG) to start the installation.
3. When prompted, accept the licensing agreement to continue the installation.
4. To enable or disable usage reporting complete the following steps for your operating system.
    
    This option allows us to gather usage pattern data to improve the product. For more information about this option and how to turn it off after installation, see [Turn off usage reporting](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#usage). For more information about the type of data we collect, see [Tableau Product Usage Data](https://www.tableau.com/product-usage-data).
    
    **Windows**
    
    - To opt out of providing usage data, select the Don't send product usage data check box.
    
    **Mac**
    
    - On the Installation Type step, in the bottom-left of the install wizard, click Customize. To opt out of sending product usage data, select the Don't send product usage data check box.
5. (Optional) To customize the install, on the Install welcome screen for Windows or on the Installation Type step for the Mac, click Customize and change any of the following options:
    
    **Windows**
    
    ![A Tableau Prep Builder setup window displaying options for customizing the installation.](/tableau/current/en-us/desktopdeploy/en-us/Img/desktop_deploy_install_prep_mac_23_2.png)
    
    - Install location: Specify a different location to install Tableau Prep Builder.
    - Create a desktop shortcut: Clear the check box if you don't want to automatically create a desktop shortcut for Tableau Prep Builder.
    - Create a Start menu shortcut: Clear the check box if you don't want to automatically add a shortcut for Tableau Prep Builder to the Start menu
    - Enable error reporting : If Tableau Prep Builder has a problem and shuts down unexpectedly, crash dump files and logs are generated and placed in your My Tableau Prep Builder Repository > Logs and My Tableau Prep Builder Repository > Logs > crashdumps files.
        
        To turn off this option during install, clear this check box during install. To turn this option off after installation see [Turn off error reporting](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#error_off).
    - > [!IMPORTANT]
        > 
        > Tableau Prep Builder is only available in 64-bit and If you already have 32-bit drivers installed, you'll need to install the 64-bit version of those drivers to connect to your data with Tableau Prep Builder.
    
    **Mac**
    
    ![Tableau prep builder custom install package options for mac.](/tableau/current/en-us/desktopdeploy/en-us/Img/desktop_deploy_install_prep_23_2.png)
    
    - Create a desktop shortcut: Select the check box to automatically create a desktop shortcut for Tableau Prep Builder.
    - Don't send product usage data: Select the check box to opt out of sending product usage data.
    - Enable crash recovery: Clear the check box to turn off file recovery. In the event of a crash, flow files won't automatically be saved. For more information about managing this option post-install, see [Turn off file recovery](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#autosave_off).
6. Click Install to begin the product installation.
7. For Windows environments, if you selected to add a start menu or desktop shortcut, you can start the product from the Start menu or Desktop. To start the product from the executable, go to the install directory (the default is: `C:\Program Files\Tableau\Tableau Prep Builder<_version_`\> and select `Tableau Prep Builder.exe`.

## Install Tableau Desktop Public Edition

1. As an Administrator, log in to the computer where you are installing Tableau Desktop Public Edition.
2. Depending on your operating system, do one of the following:
    
    - **For Windows**: Run the installer and follow the prompts.
    - **For Mac**: Open the Disk image file (.DMG), and then double-click the installer package (.PKG) to start the installation.
3. On the Welcome screen, ensure that the product is the Tableau Desktop Public Edition and accept the licensing agreement to continue the installation.
    
    ![The setup window for Tableau Desktop Public Edition prompting you to agree to the license terms.](/tableau/current/en-us/desktopdeploy/en-us/Img/desktop_deploy_install_pub.png)
4. To enable or disable usage reporting complete the following steps for your operating system.
    
    This option allows us to gather usage pattern data to improve the product. For more information about this option and how to turn it off after installation, see [Turn off usage reporting](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#usage). For more information about the type of data we collect, see [Tableau Product Usage Data](https://www.tableau.com/product-usage-data).
    
    **Windows**
    
    - To opt out of providing usage data, select the Don't send product usage data check box.
    
    **Mac**
    
    - On the Installation Type step, in the bottom-left of the install wizard, click Customize. To opt out of sending product usage data, select the Don't send product usage data check box.
5. (Optional) To customize the install, on the Install welcome screen for Windows or on the Installation Type step for the Mac, click Customize and change any of the following options:
    
    **Windows**
    
    ![The Tableau Public 2023.2 setup window displaying installation options.](/tableau/current/en-us/desktopdeploy/en-us/Img/desktop_deploy_install_pub_cust.png)
    
    - Install location: Specify a different location to install Tableau Prep Builder.
    - Create desktop shortcut: Clear the check box if you don't want to automatically create a desktop shortcut for Tableau Desktop Public Edition.
    - Create Start menu shortcut: Clear the check box if you don't want to automatically create a Start menu shortcut for Tableau Desktop Public Edition.
    - Check for Tableau product updates: Clear the check box if you want to disable the product update feature. This feature checks for maintenance updates and installs them automatically. If you disable this option at install it also disables the menu option for users.
    
    **Mac**
    
    ![A Tableau Public installation screen showing installation options.](/tableau/current/en-us/desktopdeploy/en-us/Img/desktop_deploy_install_pub_mac_23_2.png)
    
    - Create a desktop shortcut: Select the check box to automatically create a desktop shortcut for Tableau Prep Builder.
    - Don't send product usage data Select the check box to opt out of sending product usage data.
6. Click Install to begin the product installation.

## Other articles in this section