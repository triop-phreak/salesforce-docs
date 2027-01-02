---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 582f592baeee2f144d33bd32c867ee3fcf3ab086fd2c13f09b7bf108f59fe2fa
title: Troubleshoot Server Sign in Problems
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/sign_in_server_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/sign_in_server_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb058a6e461b815ec980a0841ce6e833f62625cb62b41c933c85f7b2c751cfef
description: Troubleshoot sign-in problems for TSM and Tableau Server.
---
[Skip to main content](#main-content)

# Troubleshoot Server Sign in Problems

There are several different sign in options between Tableau Services Manager (TSM) and Tableau Server.

- **TSM**—If you are not able to sign into TSM, make sure you are using credentials for a user who has administrative rights to the computer where TSM is installed. This user may or may not also be a Tableau Server administrator. This is true whether you are signing in to the Web UI or the CLI. For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server-linux/en-us/sign_in_tsm.htm).
- **Tableau Server**—
    
    - Administrators: if you are signing into Tableau Server as an administrator, you must use credentials for a user who has an administrator role in Tableau Server. You create the initial administrator when you first install Tableau, but can add other users as administrators once Tableau is installed and running. For more information, see [Sign in to the Tableau Server Admin Area](https://help.tableau.com/current/server-linux/en-us/sign_in_server_admin.htm).
    - Non-administrative users: If you are signing into Tableau Server as a user, you need to be use credentials for a user who has been added to Tableau Server. For more information, see [Sign in to Tableau Server or Tableau Cloud](https://help.tableau.com/current/pro/desktop/en-us/sign_in_server.htm).
        
        **Note:** If users with valid credentials are unable to sign into Tableau Server, make sure you have not added a node without applying pending changes. If you have a pending new node, signing into Tableau Server may not be possible.

## Troubleshooting scenarios