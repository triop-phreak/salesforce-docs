---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 721277e92a08d17c7a63332e822c9a17ceb5a31691ada0af85a0c71132725058
title: Resource Blocks
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/to_resource_blocks.md
canonical_url: https://help.tableau.com/current/online/en-gb/to_resource_blocks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbbd2a8ccc81b24ffa58b7d5f0e2f332f1a6fbf7d72e7305874b783f230decb7
description: Understand Resource Blocks, units of compute capacity for running Tableau Prep Conductor flows.
---
[Skip to main content](#main-content)

# Resource Blocks

Resource blocks are units of compute capacity in Tableau Cloud. Resource Blocks run Tableau Prep Conductor flows. Each Resource Block can run one flow at a time so the number of flows you can run concurrently is equal to the number of Resource Blocks that you have.

By default, you get one Resource Block per site. One Resource Block is equivalent to one [concurrent flow job](https://help.tableau.com/current/online/en-gb/cloud_manager_capacity.htm#flows). You can purchase additional resource blocks for additional concurrent flow jobs capacity by contacting your Tableau account manager or learn more by visiting the Tableau [pricing](https://www.tableau.com/en-gb/pricing/teams-orgs).