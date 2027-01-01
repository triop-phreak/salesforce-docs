---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a13df1d1eb1b83f5379f586e1b149bbe72cde9407146df58c7f5c7d6db409a4c
title: Considerations for Configuring On-Demand Record Rollup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_on_demand_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_on_demand_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6126cd23481beb1d93436a83639bf2268b7af7688b6e30d403028e2d75015b5
description: Before you set up on-demand record rollup for record rollup definitions, review these considerations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Configuring On-Demand Record Rollup

Before you set up on-demand record rollup for record rollup definitions, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

- On-demand record rollup is available only for the definitions where the rollup target object is set to Account, Party Relationship Group, or any custom object.
- When you enable on-demand record rollup for a rollup definition, to manage on-demand record rollup operations, a Data Processing Engine definition is created and mapped to the rollup definition.
- The Data Processing Engine definition that's associated with the record rollup definition to manage on-demand record rollup operations isn’t visible. However, this Data Processing Engine definition and its associated resources, such as data source objects, nodes, fields, and filter conditions are considered in the total count of Data Processing Engine definition limits available in Salesforce. See the [org limits for Data Processing Engine definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_limits.htm&type=5&language=en_US).
- On-demand record rollup operations:
    - Can process up to 50000 object records.
    - Can roll up to 100 object records for each record rollup definition.
    - Can support up to 6 MB of heap size.
    - Can support up to 10000 milliseconds of CPU time.
- You can’t define filter conditions by using encrypted fields in record rollup definitions that are configured for on-demand record rollup.
- If you enabled on-demand record rollup for a definition, you must use the ShowMultipleRecordRollupResults component to view multiple rollup results. This component provides the refresh option for your business executives to instantly refresh the rollup results.
- The ShowMultipleRecordRollupResults component shows the time when rollup results were last refreshed, whether through an on-demand or a scheduled batch refresh operation.