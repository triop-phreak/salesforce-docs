---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69ffbb6f505b725179ec4447f90c17217febd46b530119979c3face12a4b69e6
title: Using the User Interface Uninstaller
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 527eb73952853c31cffacf1595ba8a1109bd04b1e2ef270f40ad9475617d23f6
description: Uninstall Tableau Desktop or Prep Builder using the user interface uninstaller.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Skip to main content](#main-content)

# Using the User Interface Uninstaller

You can have multiple Tableau Desktop and Tableau Prep Builder installations on your computer. If you want to remove older versions or you want to perform a clean installation with default settings, you can completely remove the products, including preferences, saved application state and sample files.

**Windows**

1. Go to Control Panel > Programs \> Programs and Features.
2. From the list of programs, right-click on the Tableau product and select Uninstall/Change.
3. From the Modify Setup menu, select Uninstall.
4. Navigate to C:/Program Files/Tableau.
5. Delete the Tableau <version\> folder for the version of Tableau product that you uninstalled.

**Mac**

1. From the Applications folder, delete the Tableau application.
2. From your Documents folder, delete My Tableau Repository. Be sure to preserve any user-created files. As an alternative to deleting My Tableau Repository, you can rename the folder. For example: _My Tableau Repository Backup_.
3. From Preferences in the Library folder, delete all files whose names begin with com.tableau.
4. From Saved Application State in the Library folder, delete all folders whose names begin with com.tableau.

Some folders are hidden on the Mac.

- To show hidden folders, press Command+Shift+Dot.
- To navigate to hidden folders:
    1. ​​In Finder, select Go > Go To Folder... (Command+Shift+G).
    2. In dialog box, type the folder name such as ~/Library/Preferences.

> The ~ is a shortcut for the current user's Home directory, located at /Users/<_username_\>. If Tableau Desktop or Tableau Prep is used by multiple users on the affected computer, repeat steps 2 to 4 for each user.