---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1bfa28fd888d32a5916c3b8881144f368fca2c78fa9bd8a13ee2f28a0adac00
title: Set Up Record Rollup Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 877284c0cfe71f6b5caccd2b0a4f05f2ced53b4660c6b08aafd7b4162f07b088
description: Assign users the necessary permission sets and object permissions. Create record rollup definitions and activate them. Sync record rollup definition details with Data Processing Engine. Create a schedule-triggered flow for an active record rollup definition and run the flow. The flow executes the Data Processing Engine definition associated with the record rollup definition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Record Rollup Definitions

Assign users the necessary permission sets and object permissions. Create record rollup definitions and activate them. Sync record rollup definition details with Data Processing Engine. Create a schedule-triggered flow for an active record rollup definition and run the flow. The flow executes the Data Processing Engine definition associated with the record rollup definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

- **[Editions and Permissions for Record Rollup Definitions](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&release=264.0.0&type=5)**  
    Review the supported permissions and editions for Record Rollup Definitions.
- **[Assign Object Permissions for Record Rollup Definitions](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_assign_object_permissions.htm&release=264.0.0&type=5)**  
    To view record rollup results, enable permissions for the Record object.
- **[Enable Data Pipelines](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_enable_datapipelines.htm&release=264.0.0&type=5)**  
    To create and manage record rollup definitions, enable Data Pipelines in Setup.
- **[Create a Record Rollup Definition and Sync the Definition Details](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_create_definition.htm&release=264.0.0&type=5)**  
    Create a record rollup definition by specifying rollup objects, filter conditions, and join conditions. Activate the definition, and sync the definition details to generate a Data Processing Engine definition.
- **[Periodically Run Record Rollup Definitions by Using Schedule-Triggered Flows](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_flows.htm&release=264.0.0&type=5)**  
    After you activate and sync record rollup definitions, to get the aggregated records, run the Data Processing Engine associated with active record rollup definitions. To ensure that any recent updates to the record rollup definitions are accounted for, create schedule-triggered flows so that active record rollup definitions are periodically run.
- **[Edit a Record Rollup Definition](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_edit_definition.htm&release=264.0.0&type=5)**  
    Edit only the definitions that are in the draft status or the inactive status.
- **[Delete a Record Rollup Definition](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_delete_definition.htm&release=264.0.0&type=5)**  
    Delete draft record rollup definitions that you aren’t using.
- **[Setup and Configuration of On-Demand Record Rollup](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_set_up_on_demand_record_rollup.htm&release=264.0.0&type=5)**  
    To help your business executives refresh record rollup results instantly, enable on-demand record rollup in your org. Edit the definitions and configure on-demand record rollup.
- **[Customize Lightning Pages to View Record Rollup Results](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_customize_pages.htm&release=264.0.0&type=5)**  
    To show record rollup results in a clear and organized format, add the prebuilt component to the rollup target object’s Lightning record page.
- **[Considerations for Using Record Rollup Definitions](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_considerations.htm&release=264.0.0&type=5)**  
    When you set up record rollup definitions, keep in mind these considerations for creating, updating, deleting, and managing record rollup definitions.