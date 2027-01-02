---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0aaa24846c4e6f1ec4d1c8fb5de935c889d3a81fb89d7ee0b2697f989e23ef19
title: Site Availability
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f05fbc3d3529f7eb91e1af2714db673fc35356d06b5c3dda9d3d3c1f87ab3f0
description: Activate or suspend a Tableau Server site.
---
[Skip to main content](#main-content)

# Site Availability

A site can become suspended or locked due to a site import failure, or because a server administrator chooses to suspend the site for a period of time.

When a site is suspended, only the server administrator can activate the site to make it available again.

**Note**: If a site becomes locked and you cannot access the Sites page through the Server interface, use the [tsm sites unlock](https://help.tableau.com/v0.0/server-linux/en-us/cli_sites_tsm.htm#TSMUnlock) command to change the state to active.

## To activate or suspend a site

1. In the site menu, click Manage All Sites, and then click Sites.
2. Select the site, and then select Actions > Activate or Suspend.
    
    ![A list of Tableau sites with a dropdown menu open, with the "Activate..." action selected.](/tableau/next/en-us/server-linux/en-us/Img/sites_activate.png)