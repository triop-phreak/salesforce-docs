---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fe6458d1ff5556098c1589c293abfcefe8b9b334c2997e702f3118832d154a4
title: Jump-start Installation
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/jumpstart.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a4c5659ec6dc83e9af855ecb9a00ebcc20572b6c3404e7d1550ad540d15ffb2
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Jump-start Installation

This topic provides all of the steps required to perform a basic, quick-start installation of Tableau Server using the command line. The purpose of the configuration described here is to provide the quickest, simplest path to a Tableau Server installation on a computer running a supported CentOS or Ubuntu distribution of Linux. Use this procedure as practice, to try out the Tableau Server installation, management and user experience before your actual server deployment.

**Important**: Do not use this procedure as a stand-alone resource for deploying Tableau Server into a production environment. To deploy Tableau Server into a production environment, refer to the content at [Install and Configure Tableau Server](https://help.tableau.com/current/server-linux/en-gb/install_config_top.htm).

The procedures in this topic will install an instance of Tableau Server for Linux with the following characteristics:

- Operating system: Supported RHEL-like Linux distribution or Ubuntu. (As of July 2022, Tableau no longer supports Debian distributions. For more information, see [this Tableau Community post](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).)
- Identity store: local authentication
- Gateway port: 80
- Tableau Server administrator account: admin

## Before you begin

Review the topic, [Before you install...](https://help.tableau.com/current/server-linux/en-gb/requ.htm). The procedure below assumes that you have installed Linux on conforming hardware and according to the environmental requirements specified in that topic.

Note that the computer you install on must meet the minimum hardware requirements specified in [Minimum Hardware Requirements and Recommendations for Tableau Server](https://help.tableau.com/current/server-linux/en-gb/server_hardware_min.htm). The setup program will not install Tableau Server onto systems that do not meet the minimum hardware requirements.

## Step 1: Install Tableau Server package and start Tableau Services Manager

Install Tableau Server with your distribution package manager, then run a script to initialise Tableau Services Manager (TSM). Tableau Services Manager is a the management toolset used to install, configure and manage Tableau services.

The initialise script is included with the installed package. For more details, see [Install and Initialise TSM](https://help.tableau.com/current/server-linux/en-gb/setup.htm).

1. Log on as a user with `sudo` access to the computer where you want to install Tableau Server.
2. Navigate to the directory where you copied the Tableau Server installation package.
3. Use the package manager to install the Tableau Server package.
    
    Do not install to a location using a symbolic link or to a directory on a Network File System (NFS) volume.
    
    - On RHEL-like distributions, including CentOS, run the following commands, where `<version>` is formatted as major-minor-maintenance (ex: `2019-2-5`):
        
        `sudo yum update`
        
        `sudo yum install tableau-server-<version>.x86_64.rpm`
        
        **Note:** When you use `yum` to install Tableau Server, all dependent packages are automatically downloaded and installed. This is the preferred method for installing Tableau. If your organisation does not allow you to use `yum` and you must install using `rpm -i`, you must also install all dependent packages separately.
    - On Ubuntu, run the following commands, where `<version>` is formatted as major-minor-maintenance (ex: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. Navigate to the `scripts` directory:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
5. Run the following script to start TSM:
    
    `sudo ./initialize-tsm --accepteula`
6. After initialisation is complete, close the terminal session:
    
    `exit` or `logout`

## Step 2: Activate and register Tableau Server

Before you can configure Tableau Server, you must activate a licence and register. For more details, see [Activate and Register Tableau Server](https://help.tableau.com/current/server-linux/en-gb/activate.htm).

1. Open a Bash session and sign in with the same account that you previously used to run `initialize-tsm`.
2. Activate the Tableau Server licence. Run the following command:
    
    `[tsm licences](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm) activate -k <license_key>`
3. Register Tableau Server. Generate a template that you can edit by running the following command:
    
    `[tsm register](https://help.tableau.com/current/server-linux/en-gb/cli_register_tsm.htm) --template > /path/to/registration_file.json`
4. Open a text editing program, fill in the registration file, save it, then pass it with the following command:
    
    `[tsm register](https://help.tableau.com/current/server-linux/en-gb/cli_register_tsm.htm) --file /path/to/registration_file.json`

## Step 3: Configure local identity store

You must configure the identity store settings. This procedure simplifies installation setting identity store to local authentication. Workbook examples are installed by default. For more details on customising these defaults, see [Configure Initial Node Settings](https://help.tableau.com/current/server-linux/en-gb/config_general.htm).

- Pass the configuration file with the following command:
    
    ``[tsm settings](https://help.tableau.com/current/server-linux/en-gb/cli_settings_tsm.htm) import -f `/opt/tableau/tableau_server/packages/scripts.<version_code>/`config.json``

## Step 4: Finalise installation

The final steps of installation are to apply changes, initialise and start TSM, and then to create the administration account. More details about these steps are at [Configure Initial Node Settings](https://help.tableau.com/current/server-linux/en-gb/config_general.htm).

1. Apply the configurations you made in the previous steps. Run the following command:

`[tsm pending-changes](https://help.tableau.com/current/server-linux/en-gb/cli_pending-changes.htm) apply`

3. Initialise and start Tableau Server. Run the following command:

`[tsm initialise](https://help.tableau.com/current/server-linux/en-gb/cli_initialize_tsm.htm) --start-server --request-timeout 1800`

5. Create the Tableau Server administrator account. Run the following command:
    
    `tabcmd [initialuser](https://help.tableau.com/current/server-linux/en-gb/tabcmd_cmd.htm#initialu) --server 'localhost:80' --username 'admin' --password '<password>'`
    
    Where `'<password>'` is a strong password. Enclose the password and other arguments in single quotes.

Use the `admin` account that you created to access the Tableau Server admin web pages. See [Sign in to the Tableau Server Admin Area](https://help.tableau.com/current/server-linux/en-gb/sign_in_server_admin.htm).

## Step 5: Install PostgreSQL drivers

To validate that Tableau Server is installed and running properly and to review the built-in administrative views, you must install the PostgreSQL driver.

1. Download PostgreSQL drivers from the [Driver Download page](https://www.tableau.com/en-gb/support/drivers).
2. Copy the .jar file to this folder (you may have to create it manually): `/opt/tableau/tableau_driver/jdbc`.
3. Restart TSM:
    
    `tsm restart`
4. To validate that the drivers installed, navigate to the [Administrative Views](https://help.tableau.com/current/server-linux/en-gb/adminview.htm) in Tableau Server.