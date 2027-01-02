---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a2c357d27213a4dc7236b4b2c01e055530d87e8f22d007955d04bad3270bfe3
title: Resource Blocks
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/online/to_resource_blocks.md
canonical_url: https://help.tableau.com/v0.0/online/en-us/to_resource_blocks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 228e9e841e08f3532d4a1b77ecd5059a29343630b8f457544e6750989ed63e04
description: Understand Resource Blocks, units of compute capacity for running Tableau Prep Conductor flows.
---
[Skip to main content](#main-content)

# Resource Blocks

Resource blocks are units of compute capacity in Tableau Cloud. Resource Blocks run Tableau Prep Conductor flows. Each Resource Block can run one flow at a time so the number of flows you can run concurrently is equal to the number of Resource Blocks that you have.

By default, you get one Resource Block per site. One Resource Block is equivalent to one [concurrent flow job](https://help.tableau.com/v0.0/online/en-us/cloud_manager_capacity.htm#flows). You can purchase additional resource blocks for additional concurrent flow jobs capacity by contacting your Tableau account manager or learn more by visiting the Tableau [pricing](https://www.tableau.com/pricing/teams-orgs).