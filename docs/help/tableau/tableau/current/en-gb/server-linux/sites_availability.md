---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5a5f55f95c83f0c776fa25a10a0612668f3800866be4e486a9ae436e7f2cc12
title: Site Availability
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13dc8914101ac9dfb18dbd9f5494a461735bd0804e1ff2ae95cf87f10aaef6f2
description: Activate or suspend a Tableau Server site.
---
[Skip to main content](#main-content)

# Site Availability

A site can become suspended or locked due to a site import failure, or because a server administrator chooses to suspend the site for a period of time.

When a site is suspended, only the server administrator can activate the site to make it available again.

**Note**: If a site becomes locked and you cannot access the Sites page through the Server interface, use the [tsm sites unlock](https://help.tableau.com/current/server-linux/en-gb/cli_sites_tsm.htm#TSMUnlock) command to change the state to active.

## To activate or suspend a site

1. In the site menu, click Manage All Sites, and then click Sites.
2. Select the site, and then select Actions > Activate or Suspend.
    
    ![A list of Tableau sites with a dropdown menu open, with the "Activate..." action selected.](/tableau/current/en-gb/server-linux/en-gb/Img/sites_activate.png)