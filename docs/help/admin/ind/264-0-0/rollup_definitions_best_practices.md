---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65ce1513c2717500d1a8b1931167421bf55619b703503514f5a9c5af72aa1c86
title: Best Practices for Managing Record Rollup Refresh Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76967f15fc4ff5262f03950fb4440ab1db71614aa21cac4c54b36749aa912ba7
description: On-demand record rollup helps your business executives refresh record rollup results instantly. Scheduled batch runs all the active record rollup definitions according to a predefined schedule refreshing rollup results periodically. Explore the key differences between scheduled batch and on-demand record rollup refresh operations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Best Practices for Managing Record Rollup Refresh Operations

On-demand record rollup helps your business executives refresh record rollup results instantly. Scheduled batch runs all the active record rollup definitions according to a predefined schedule refreshing rollup results periodically. Explore the key differences between scheduled batch and on-demand record rollup refresh operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Scheduled batch approach involves [creating a scheduled-triggered flow](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_flows.htm&language=en_US) that runs all the active record rollup definitions refreshing record rollup results periodically.

- Salesforce recommends that the primary approach for refreshing rollup results must be through the scheduled batch.
- Scheduled batch refreshes rollup results associated with all the active record rollup definitions in your org.
- It provides organizations the flexibility to set their own schedules to refresh rollup results based on the business needs, ensuring the rollup results are up-to-date without the need for constant manual intervention.
- Scheduled batch is designed to handle large volumes of data and is useful for routine operations and long-term data management without overwhelming system resources.

On-demand record rollup helps your business executives refresh record rollup results instantly, ensuring that the rollup results they're working with is always up-to-date and accurate.

On-demand record rollup is:

- A strategic tool that can be used between two scheduled updates to refresh rollup results instantly according to your critical business needs.
- Designed to refresh the rollup results for a specific definition and a rollup target object.
- Useful in scenarios where up-to-date data is crucial, such as preparing for an urgent client meeting or responding to a critical business requirement. It provides flexibility and responsiveness, allowing teams to make informed decisions based on the latest data.
- Efficient for handling low volumes of data, ensuring that the most current information is available when it matters most.