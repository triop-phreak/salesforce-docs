---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec6c8266b53219d0755f403a22db03ef1e818804562055e2d462bc41e47d172a
title: Activate Data Processing Engine Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42400ff8a9ee0bd0f2931f902306553b35c2774cf8ac00439a90bb24ea2d086a
description: Validate and enable your definition to run in your org after you've added and configured the data source, transformation nodes, and writeback object nodes
products:
  - Cross Cloud
release: "264"
---
# Activate Data Processing Engine Definitions

Validate and enable your definition to run in your org after you've added and configured the data source, transformation nodes, and writeback object nodes

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

1. Click **Activate** in the definition builder.
2. Validate the definition to make sure that it’s correct and can be run.
    
    Resolve any errors that are highlighted in the definition.

To edit or delete an active definition, deactivate it first. You can't deactivate a definition while one of its runs is in progress. From Monitor Workflow Services, confirm that the definition's runs are no longer In Process, and then deactivate the definition.

#### See Also

- [Troubleshoot Design Errors](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot.htm&language=en_US)