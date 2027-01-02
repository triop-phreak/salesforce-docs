---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 810ea1976237469b91e7403003d12c9e59cc97af14fda253e475ef5182aaf496
title: Using the User Interface Uninstaller
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 172f919f632197e0df1f1cbb303a1df6e1ced9f339287b9f3fc3ef65d825c317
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
2. From the list of programs, right-click the Tableau product and select Uninstall/Change.
3. From the Modify Setup menu, select Uninstall.
4. Navigate to C:/Program Files/Tableau.
5. Delete the Tableau <version\> folder for the version of Tableau product that you uninstalled.

**Mac**

1. From the Applications folder, delete the Tableau application.
2. From your Documents folder, delete My Tableau Repository. Be sure to preserve any user-created files. As an alternative to deleting My Tableau Repository, you can renamed the folder. For example: _My Tableau Repository Backup_.
3. From Preferences in the Library folder, delete all files whose names begin with com.tableau.
4. From Saved Application State in the Library folder, delete all folders whose names begin with com.tableau.

Some folders are hidden on the Mac.

- To show hidden folders, press Command+Shift+Dot.
- To navigate to hidden folders:
    1. ​​In Finder, select Go > Go To Folder... (Command+Shift+G).
    2. In dialog box, type the folder name such as ~/Library/Preferences.

> The ~ is a shortcut for the current user's Home directory, located at /Users/<_username_\>. If Tableau Desktop or Tableau Prep is used by multiple users on the affected computer, repeat steps 2 through 4 for each user.