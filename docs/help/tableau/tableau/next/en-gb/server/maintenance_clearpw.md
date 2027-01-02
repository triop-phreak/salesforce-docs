---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8800dde1346f3d57797ad1a16e670cb95ce762ac7654baa0bb8d4d0e949505a7
title: Clear Saved Data Connection Passwords
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e61c414a61278949f5a2d17866e83575af709fb49d04db486350c4f39886f5bf
description: Clear saved data connection passwords for all Tableau Server users.
---
[Skip to main content](#main-content)

# Clear Saved Data Connection Passwords

As the server administrator, if you enable users to save data source passwords, server users can save data source passwords across multiple visits and browsers so they are no prompted for their credentials each time they connect to a data source.

You can reset the data source passwords for all Tableau Server users. Doing this forces them to sign in to the data sources the next time they visit a view that requires database authentication. Server users can also clear their saved data connection passwords on an individual basis using their [User Preferences](https://help.tableau.com/current/pro/desktop/en-gb/useracct.htm) page.

### To clear saved data connection passwords for all server users:

1. In a single-site server, click Settings \> General. On a multi-site server, select Manage all sites, then click Settings > General.
    
    ![General tab of the Tableau site settings page.](/tableau/next/en-gb/server/en-gb/Img/maintenance1a.png)
2. Under Saved Credentials, click Clear All Saved Credentials.
    
    ![Saved Credentials settings with the button to clear all saved credentials highlighted.](/tableau/next/en-gb/server/en-gb/Img/maintenance5.png)