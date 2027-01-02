---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6b5fc0aab4ca6561bbc9cbf7ae31b4e58cebfa149025eb32f6eaea73b0c115e
title: Site Availability
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89dffe67586889c1bccbd2a7f2e04ed2b0dd6e3e9921090c4cffe2cb2ba0fae4
description: Activate or suspend a Tableau Server site.
---
[Skip to main content](#main-content)

# Site Availability

A site can become suspended or locked due to a site import failure, or because a server administrator chooses to suspend the site for a period of time.

When a site is suspended, only the server administrator can activate the site to make it available again.

**Note**: If a site becomes locked and you cannot access the Sites page through the Server interface, use the [tsm sites unlock](https://help.tableau.com/v0.0/server/en-us/cli_sites_tsm.htm#TSMUnlock) command to change the state to active.

## To activate or suspend a site

1. In the site menu, click Manage All Sites, and then click Sites.
2. Select the site, and then select Actions > Activate or Suspend.
    
    ![A list of Tableau sites with a dropdown menu open, with the "Activate..." action selected.](/tableau/next/en-us/server/en-us/Img/sites_activate.png)