---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8432e5ae14f0034c4edb123544c52d6c47288e008926eb55d7246e10e19638ac
title: View Server Version
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/version_server_view.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/version_server_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 238cf48e679b8859b6df6dc442a064c0de2cdf3ba4a58d0b8500c8a46c99c934
description: View the Tableau Server and TSM version numbers.
---
[Skip to main content](#main-content)

# View Server Version

The version of Tableau Server you are running is important. It determines the functionality and capabilities you have access to. Version is also important when you are upgrading, because in some cases how you upgrade depends on which version you are upgrading from, and which version you are upgrading to. Knowing your version is easy, once you understand how to find it.

- Viewing version in Tableau Server—All server users can view the version of Tableau Server from the Help menu in the server web UI.
- Viewing version in Tableau Services Manager (TSM)—TSM administrators can view the versions of TSM and Tableau Server from the TSM command line (CLI).

## Viewing the server version from the Tableau Server web UI

- While logged into Tableau Server, click the information icon (![Info icon.](/tableau/current/en-us/server-linux/en-us/Img/icon_info.png)) and About Tableau Server.
    
    ![A dropdown menu with the options for Search Help, Server Help, Support, and About Tableau Server.](/tableau/current/en-us/server-linux/en-us/Img/help_menu.png)
    
    The version of Tableau Server is listed in the About Tableau Server dialog box:
    
    ![A dialog box with the Tableau Server version, 2018.2.5 (20182.18.1214.0751), and 64-bit Linux.](/tableau/current/en-us/server-linux/en-us/Img/about_server_linux.png)

## Viewing the server version and TSM version from the TSM command line

1. Open a command prompt as administrator on the initial node (the node where TSM is installed).
2. Run the following command:
    
    `tsm version`

The output displays the versions of Tableau Services Manager (TSM) and Tableau Server.

For example:

C:\\>tsm version  
Tableau Services Manager command line version 20182.18.1214.0751.  
Tableau Server version 20182.18.1214.0751.

## Short version, long version, and version\_code

In most cases, when you need to know your version number, you need to know the "short" version. This version number displays in the About Tableau Server dialog box and is made up of three parts: major, minor, and maintenance versions. The short version number has this format: `nnnn.n.n`. For example: `2018.2.5`.

A longer version includes the major and minor version numbers, as well as other build-specific information, and has this format: `nnnnn.nn.nnnn.nnnn`, for example: 20182.18.1214.0751. When you see a reference to `<version_code>` in this documentation, it means this longer version. The most common reference to this `version_code` or long version in the documentation is when we are discussing install locations or paths to the scripts or bin directories.

Tableau Server is installed in a `/packages` directory, with subdirectories that include the long version in the path name. This means that when you are navigating to a location within the `/packages` directory, you need to include the long version. For example, the `/scripts` directory: `/opt/tableau/tableau_server/packages/scripts.<version_code>/`.

For example: `/opt/tableau/tableau server/packages/scripts.20182.18.1214.0751`

### Finding the long version number

This longer version also displays in the About Tableau Server dialog box, in parentheses:

![Tableau Server version information dialog box with version highlighted.](/tableau/current/en-us/server-linux/en-us/Img/about_server_linux-long.png)