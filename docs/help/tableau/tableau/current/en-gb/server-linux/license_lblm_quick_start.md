---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56495bba3892dbb289a2877492c23e6833a813a8765fbbd39dfee341beb23a1b
title: "Quick Start: Use Login-based Licence Management with Tableau Server"
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f2e07fdf451fa6124d2a5b2e776cc9d8221d5c5840e7d61620ffd62e992f6a6
description: Quick start for using login-based license management with Tableau Server.
---
[Skip to main content](#main-content)

# Quick Start: Use Login-based Licence Management with Tableau Server

You can use the following steps to get up and running quickly with login-based licence management.

### Step 1: Install Tableau Server

To use login-based licence management to activate Tableau, you must install Tableau Server version 2021.1 or later, and activate it with a product key that is enabled for login-based licence management. Login-based licence management enables Tableau Creator users to sign-in and activate Tableau Desktop or Tableau Prep Builder.

**Note:** If your Tableau Server product key is not enabled for login-based licence management in the Tableau Customer Portal, contact your Tableau account representative.

The following topics provide additional information about installing Tableau Server and using login-based licence management to activate Tableau Desktop and Tableau Prep Builder:

- [Install and Configure Tableau Server](https://help.tableau.com/current/server-linux/en-gb/install_config_top.htm)
- [Get Started with Tableau Server on Linux](https://help.tableau.com/current/server-linux/en-gb/get_started_server.htm)

To change login-based licence management configuration settings, or to disable login-based licence management on Tableau Server, see [Change login-based licence management settings](https://help.tableau.com/current/server-linux/en-gb/license_lblm.htm#Step_2).

### Step 2: Add authorised users to Tableau Server

After you activate Tableau Server, you can [add authorised users](https://help.tableau.com/current/server-linux/en-gb/users_add.htm). When adding users, you’ll need to select the site role for that user, for example Creator, Explorer or Site Administrator. Users who will activate Tableau Desktop or Tableau Prep Builder must be assigned to a Creator site role (Creator or Site Administrator Creator). For more information on site roles, see [Set Users’ Site Roles](https://help.tableau.com/current/server-linux/en-gb/users_site_roles.htm).

### Step 3: Activate Tableau Desktop or Tableau Prep Builder

A Creator user must download and install Tableau Desktop and/or Tableau Prep Builder on their computer before they can be activated using login-based licence management. For more information, see [Install Tableau Desktop or Tableau Prep Builder from the User Interface](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_download_and_install.htm).

1. Launch Tableau Desktop or Tableau Prep Builder.
    
    If this is the first time you’ve launched Tableau Desktop or Tableau Prep Builder, you have the option of starting a 14-day free trial for Tableau Prep Builder, downloading Tableau Desktop Free Edition or activating Tableau.
2. Click Activate Tableau.
3. On the Activate Tableau screen, click Activate by signing in to a server, to sign in and activate Tableau using login-based licence management.
4. When prompted, specify the URL for Tableau Server to sign in using your credentials.
5. After you are authenticated by Tableau Server, Tableau Desktop and/or Tableau Prep Builder are activated and ready to use.