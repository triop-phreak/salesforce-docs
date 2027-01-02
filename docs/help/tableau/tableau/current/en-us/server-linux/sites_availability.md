---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8f1cf0e06f06fddd78fa897f672563af1fbd1adb3d9f7f01bb467c95c31054a
title: Site Availability
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47e076cf3b8b7f11e7e57205163c4932aa893f83a11d013dc3bec5d4ad6b9493
description: Activate or suspend a Tableau Server site.
---
[Skip to main content](#main-content)

# Site Availability

A site can become suspended or locked due to a site import failure, or because a server administrator chooses to suspend the site for a period of time.

When a site is suspended, only the server administrator can activate the site to make it available again.

**Note**: If a site becomes locked and you cannot access the Sites page through the Server interface, use the [tsm sites unlock](https://help.tableau.com/current/server-linux/en-us/cli_sites_tsm.htm#TSMUnlock) command to change the state to active.

## To activate or suspend a site

1. In the site menu, click Manage All Sites, and then click Sites.
2. Select the site, and then select Actions > Activate or Suspend.
    
    ![A list of Tableau sites with a dropdown menu open, with the "Activate..." action selected.](/tableau/current/en-us/server-linux/en-us/Img/sites_activate.png)