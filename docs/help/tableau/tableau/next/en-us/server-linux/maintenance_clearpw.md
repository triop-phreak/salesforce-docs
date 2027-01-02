---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ec4dc9c417eadfdee6b90b6a56133641c73851648065652d88f38d59bf22337
title: Clear Saved Data Connection Passwords
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3f3882ff208a95a358b82e08ef5ba90598f54f21c2f63744164d28e1fb96f8f
description: Clear saved data connection passwords for all Tableau Server users.
---
[Skip to main content](#main-content)

# Clear Saved Data Connection Passwords

As the server administrator, if you enable users to save data source passwords, server users can save data source passwords across multiple visits and browsers so they are no prompted for their credentials each time they connect to a data source.

You can reset the data source passwords for all Tableau Server users. Doing this forces them to sign in to the data sources the next time they visit a view that requires database authentication. Server users can also clear their saved data connection passwords on an individual basis using their [User Preferences](https://help.tableau.com/current/pro/desktop/en-us/useracct.htm) page.

### To clear saved data connection passwords for all server users:

1. In a single-site server, click Settings \> General. On a multi-site server, select Manage all sites, then click Settings > General.
    
    ![General tab of the Tableau site settings page.](/tableau/next/en-us/server-linux/en-us/Img/maintenance1a.png)
2. Under Saved Credentials, click Clear All Saved Credentials.
    
    ![Saved Credentials settings with the button to clear all saved credentials highlighted.](/tableau/next/en-us/server-linux/en-us/Img/maintenance5.png)