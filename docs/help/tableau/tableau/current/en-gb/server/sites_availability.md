---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5f7cda1c1a4dcb94bc26069d622aef1710d826b81879df1e44f7a074836ae1e
title: Site Availability
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/sites_availability.md
canonical_url: https://help.tableau.com/current/server/en-gb/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d277db45940fca2480bec6be513d7c2c07e874146bf34e77bb06d0efc852cd0e
description: Activate or suspend a Tableau Server site.
---
[Skip to main content](#main-content)

# Site Availability

A site can become suspended or locked due to a site import failure, or because a server administrator chooses to suspend the site for a period of time.

When a site is suspended, only the server administrator can activate the site to make it available again.

**Note**: If a site becomes locked and you cannot access the Sites page through the Server interface, use the [tsm sites unlock](https://help.tableau.com/current/server/en-gb/cli_sites_tsm.htm#TSMUnlock) command to change the state to active.

## To activate or suspend a site

1. In the site menu, click Manage All Sites, and then click Sites.
2. Select the site, and then select Actions > Activate or Suspend.
    
    ![A list of Tableau sites with a dropdown menu open, with the "Activate..." action selected.](/tableau/current/en-gb/server/en-gb/Img/sites_activate.png)