---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68dc6c431a8caca027bb7bd97e94ec3b8d7836565f2db8aa2f804d86208e510a
title: Considerations for Using Record Rollup Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b010b608a901a390aca942c32e1429e980e574bb2344340948d512ab1fc6b4b
description: When you set up record rollup definitions, keep in mind these considerations for creating, updating, deleting, and managing record rollup definitions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Using Record Rollup Definitions

When you set up record rollup definitions, keep in mind these considerations for creating, updating, deleting, and managing record rollup definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Review these considerations:

- The Data Processing Engine definition associated with the active record rollup definitions isn’t visible. However, this Data Processing Engine definition and its associated resources, such as data source objects, nodes, fields, and filter conditions are considered in the total count of Data Processing Engine definition limits available in Salesforce. Refer to these [org limits for Data Processing Engine definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_limits.htm&type=5&language=en_US).
- A single Data Processing Engine definition is linked to all active record rollup definitions. When you set up a schedule-triggered flow and connect it to an active record rollup definition, all record rollup definitions associated with the linked Data Processing Engine definition are run when the flow is triggered.
- When you create a record rollup definition, you can’t select Account as the rollup source object.
- You can’t roll up financial goals to an account. When you select Financial Goal as the rollup source object in a record rollup definition, you must include Financial Goal Party as an intermediary object to establish the link between the rollup source and target objects. However, the Financial Goal Party object isn’t supported, so you can’t use Financial Goal in a record rollup definition.
- When you create a record rollup definition, you can select only fields of type Lookup and Master/Detail as join fields.
- Provide meaningful names for your record rollup definitions. The name of a record rollup definition is shown as a title in the ShowRecordRollupResults Flexcard. For example, when you create a record rollup definition to roll up the financial accounts of a household, name it Financial Accounts of a Household to ensure clarity.
- If the option for multiple currencies is enabled, the ShowRecordRollupResults component can’t support sorting for the currency fields.
- The Get Record Rollup Results Connect API populates the record rollup results into the ShowRecordRollupResults Flexcard. This Flexcard is used to show record rollup results on the target object’s record details page. This Connect API:
    - Considers the primary compact layout fields of the rollup source object specified in the record rollup definition. Review these [compact layout limitations and considerations](https://help.salesforce.com/s/articleView?id=platform.compact_layout_notes.htm&type=5&language=en_US).
    - Doesn’t consider the classic encrypted fields of the rollup source object specified in the record rollup definition.
- When you create a record rollup definition, you can’t:
    - Select compound fields as join fields.
    - Define filter conditions for compound fields.
    - Select the standard objects that don’t have activities enabled as rollup objects. However, you can select all custom objects as rollup objects.
- You can’t sort fields of type location in the record rollup results table.
- Starting in Spring ‘25, when you create or manage record rollup definitions by using custom implementations outside of the rollup framework, it's important to set up rules to ensure data integrity for the RecordAggregationResult object for these reasons:
    - The foreign key constraint value for the AggregateFromRecordId and AggregateToRecordId fields is set to SetNull.
    - The unique index on the AggregateFromRecordId, AggregateToRecordId, and RecordAggregationDefinitionId fields on the RecordAggregationResult object was removed.
- In Apex code implementations of record rollup definitions, you can’t typecast the polymorphic lookup fields AggregateFromRecordId and AggregateToRecordId of the Record Aggregation Result object.
- The Contains operator in a filter condition of a record rollup definition supports only exact matches, and not substrings.
- Localization isn’t supported for display names of record rollup definitions.