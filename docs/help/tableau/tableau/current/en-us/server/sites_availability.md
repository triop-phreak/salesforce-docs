---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c412ef14492c6d555f03657b62f87fe274fe173d3796407f9a8e23329b4d998d
title: Site Availability
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/sites_availability.md
canonical_url: https://help.tableau.com/current/server/en-us/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 875fde4b7d88b87534fc5759ee2dd306e04cbcffe85eabd8da1b1a951eb92257
description: Activate or suspend a Tableau Server site.
---
[Skip to main content](#main-content)

# Site Availability

A site can become suspended or locked due to a site import failure, or because a server administrator chooses to suspend the site for a period of time.

When a site is suspended, only the server administrator can activate the site to make it available again.

**Note**: If a site becomes locked and you cannot access the Sites page through the Server interface, use the [tsm sites unlock](https://help.tableau.com/current/server/en-us/cli_sites_tsm.htm#TSMUnlock) command to change the state to active.

## To activate or suspend a site

1. In the site menu, click Manage All Sites, and then click Sites.
2. Select the site, and then select Actions > Activate or Suspend.
    
    ![A list of Tableau sites with a dropdown menu open, with the "Activate..." action selected.](/tableau/current/en-us/server/en-us/Img/sites_activate.png)