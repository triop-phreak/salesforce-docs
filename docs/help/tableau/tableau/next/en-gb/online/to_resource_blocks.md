---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf539661af25b4b8c46d4ff1bd02281be9eb40b78f41349cf67decda0e03eed2
title: Resource Blocks
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/to_resource_blocks.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/to_resource_blocks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49b6ecd829bc848e94b1ad64da62e563a60f5f7b5b0a0ddd24e9ba8a61d2f6ca
description: Understand Resource Blocks, units of compute capacity for running Tableau Prep Conductor flows.
---
[Skip to main content](#main-content)

# Resource Blocks

Resource blocks are units of compute capacity in Tableau Cloud. Resource Blocks run Tableau Prep Conductor flows. Each Resource Block can run one flow at a time so the number of flows you can run concurrently is equal to the number of Resource Blocks that you have.

By default, you get one Resource Block per site. One Resource Block is equivalent to one [concurrent flow job](https://help.tableau.com/v0.0/online/en-gb/cloud_manager_capacity.htm#flows). You can purchase additional resource blocks for additional concurrent flow jobs capacity by contacting your Tableau account manager or learn more by visiting the Tableau [pricing](https://www.tableau.com/en-gb/pricing/teams-orgs).