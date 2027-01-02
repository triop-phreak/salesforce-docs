---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9074cf1b765dcf83adf7708366d39208a1554c47f4613a6335febaa81751acf8
title: Clear Saved Data Connection Passwords
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server/en-us/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13533fba191542546b8492a04d0047fae9a118106fe136fcb7cf4091c0aa6031
description: Clear saved data connection passwords for all Tableau Server users.
---
[Skip to main content](#main-content)

# Clear Saved Data Connection Passwords

As the server administrator, if you enable users to save data source passwords, server users can save data source passwords across multiple visits and browsers so they are no prompted for their credentials each time they connect to a data source.

You can reset the data source passwords for all Tableau Server users. Doing this forces them to sign in to the data sources the next time they visit a view that requires database authentication. Server users can also clear their saved data connection passwords on an individual basis using their [User Preferences](https://help.tableau.com/current/pro/desktop/en-us/useracct.htm) page.

### To clear saved data connection passwords for all server users:

1. In a single-site server, click Settings \> General. On a multi-site server, select Manage all sites, then click Settings > General.
    
    ![General tab of the Tableau site settings page.](/tableau/current/en-us/server/en-us/Img/maintenance1a.png)
2. Under Saved Credentials, click Clear All Saved Credentials.
    
    ![Saved Credentials settings with the button to clear all saved credentials highlighted.](/tableau/current/en-us/server/en-us/Img/maintenance5.png)