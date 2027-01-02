---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3a493050563245fd6c4c48b2fa8bf57e63a8ea8a6d786d1038c582731ed743b
title: Site Availability
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bab0da5974cb055823c03a8118c9eb97826f117d713210da0e509148a038b02
description: Activate or suspend a Tableau Server site.
---
[Skip to main content](#main-content)

# Site Availability

A site can become suspended or locked due to a site import failure, or because a server administrator chooses to suspend the site for a period of time.

When a site is suspended, only the server administrator can activate the site to make it available again.

**Note**: If a site becomes locked and you cannot access the Sites page through the Server interface, use the [tsm sites unlock](https://help.tableau.com/v0.0/server/en-gb/cli_sites_tsm.htm#TSMUnlock) command to change the state to active.

## To activate or suspend a site

1. In the site menu, click Manage All Sites, and then click Sites.
2. Select the site, and then select Actions > Activate or Suspend.
    
    ![A list of Tableau sites with a dropdown menu open, with the "Activate..." action selected.](/tableau/next/en-gb/server/en-gb/Img/sites_activate.png)