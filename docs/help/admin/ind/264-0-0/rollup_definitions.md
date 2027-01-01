---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ace7118df02ac6bc2dccc4b831076235d83eb992b2ce203d2db451593ca03b6e
title: Rollup Definitions for Record Rollups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee36e8ecdbe4bf96ffbd91f5eab401edb2ea1cacee01bb55b695e7e3b913a6fc
description: Create record rollup definitions and run them to aggregate records from multiple objects or groups. Use the intuitive UI to create record rollup definitions with just a few clicks. Specify rollup objects, filter conditions, and join conditions when you create record rollup definitions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Rollup Definitions for Record Rollups

Create record rollup definitions and run them to aggregate records from multiple objects or groups. Use the intuitive UI to create record rollup definitions with just a few clicks. Specify rollup objects, filter conditions, and join conditions when you create record rollup definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Business executives often face challenges in making well-informed decisions due to the fragmented data spread across various objects. Consolidating information from multiple objects can be complex, as these objects aren’t always directly linked.

Use Record Rollup Definitions to streamline the aggregation of records from various objects or groups. Additionally, use filters and join conditions in record rollup definitions to more effectively and efficiently aggregate records between two objects. Use the ShowRecordRollupResults component on a rollup target object’s record details page to show the record rollup results in a clear and organized format. Business executives can use this comprehensive overview of the combined data to make more informed and precise decisions.

Before you start, understand the end-to-end workflow and the key steps.

    
| STEP | ACTION | WHO | WHERE | RESULT |
| --- | --- | --- | --- | --- |
| 1 | Create and activate a record rollup definition | Admin | Record Rollup Definitions settings page | Record rollup definition is created. |
| 2 | Sync record rollup definition details with Data Processing Engine | Admin | Record Rollup Definitions settings page | A Data Processing Engine definition is created. |
| 3 | Create a flow for an active record rollup definition and run it | Admin | Flow builder | The flow executes the Data Processing Engine definition associated with the record rollup definition, and provides aggregated records that are associated with the rollup target object’s record. |
| 4 | Customize Lightning Pages to View Record Rollup Results | Admin | Record details page | The ShowRecordRollupResults component is added to a rollup target object’s record details page. |
| 5 | View the record rollup details on the record details page | Business executives | The target rollup object’s record details page | Business executives get a consolidated view of the rolled up records. |

- **[Record Rollup Definitions Basics](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_basics.htm&release=264.0.0&type=5)**  
    Get to know rollup objects, join conditions, and filter conditions, which are the key elements of a record rollup definition.
- **[Set Up Record Rollup Definitions](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_setup.htm&release=264.0.0&type=5)**  
    Assign users the necessary permission sets and object permissions. Create record rollup definitions and activate them. Sync record rollup definition details with Data Processing Engine. Create a schedule-triggered flow for an active record rollup definition and run the flow. The flow executes the Data Processing Engine definition associated with the record rollup definition.
- **[View Record Rollup Results](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_view_rollup_results.htm&release=264.0.0&type=5)**  
    View record rollup results in a clear and organized format on the record details page of a rollup target object.