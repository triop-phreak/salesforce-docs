---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f69e733053b74efec6f5e78b2861b77a2b030293e446324fdd04306e1938798
title: Resource Blocks
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_resource_blocks.md
canonical_url: https://help.tableau.com/current/online/en-us/to_resource_blocks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ad9d6cf058cd055e977a4e6e35b25d0ba3304bffae95e8c0998d15a9c99ac11
description: Understand Resource Blocks, units of compute capacity for running Tableau Prep Conductor flows.
---
[Skip to main content](#main-content)

# Resource Blocks

Resource blocks are units of compute capacity in Tableau Cloud. Resource Blocks run Tableau Prep Conductor flows. Each Resource Block can run one flow at a time so the number of flows you can run concurrently is equal to the number of Resource Blocks that you have.

By default, you get one Resource Block per site. One Resource Block is equivalent to one [concurrent flow job](https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#flows). You can purchase additional resource blocks for additional concurrent flow jobs capacity by contacting your Tableau account manager or learn more by visiting the Tableau [pricing](https://www.tableau.com/pricing/teams-orgs).