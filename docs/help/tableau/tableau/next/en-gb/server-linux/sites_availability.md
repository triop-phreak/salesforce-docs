---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78cc95bea9e0c1383c531f256627b0707a7b7dfa393a0eef0ef0f7a6161dd90d
title: Site Availability
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33280d6ad3c15406b9d4437d9d0b34ff789164289c775d36708f723eb1ae0334
description: Activate or suspend a Tableau Server site.
---
[Skip to main content](#main-content)

# Site Availability

A site can become suspended or locked due to a site import failure, or because a server administrator chooses to suspend the site for a period of time.

When a site is suspended, only the server administrator can activate the site to make it available again.

**Note**: If a site becomes locked and you cannot access the Sites page through the Server interface, use the [tsm sites unlock](https://help.tableau.com/v0.0/server-linux/en-gb/cli_sites_tsm.htm#TSMUnlock) command to change the state to active.

## To activate or suspend a site

1. In the site menu, click Manage All Sites, and then click Sites.
2. Select the site, and then select Actions > Activate or Suspend.
    
    ![A list of Tableau sites with a dropdown menu open, with the "Activate..." action selected.](/tableau/next/en-gb/server-linux/en-gb/Img/sites_activate.png)