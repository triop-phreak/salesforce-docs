---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87acf35056cc188114e3a0273ca23d6f8e45dfe02c51209bd660261316257773
title: Custom Nodes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_custom_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_custom_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de0bc8a17ff1e538dba0b74c6272470bbede08a3b72e7a3a6bdb5316eee5cbde
description: Custom nodes are pre-built transformation nodes shipped by consuming clouds such as Billing, Manufacturing Cloud, or Revenue Cloud to run domain-specific logic in a Data Processing Engine definition. Each custom node is tied to a specific process type.
products:
  - Cross Cloud
release: "264"
---
# Custom Nodes

Custom nodes are pre-built transformation nodes shipped by consuming clouds such as Billing, Manufacturing Cloud, or Revenue Cloud to run domain-specific logic in a Data Processing Engine definition. Each custom node is tied to a specific process type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_important.png)

Important You can't create or extend custom nodes by using Python, Apex classes, or external functions. If you need custom processing logic that a custom node doesn't provide, handle it outside of Data Processing Engine, for example, by using a Flow.

![Invoice Generation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Invoice Generation

The Invoice Generation process type includes a Create Billing Period Items custom node. This node processes billing schedule records and generates billing periods for each payment period in the schedule, such as monthly or quarterly installments. Billing Period Items store the payment data for each period and are used downstream to create invoice line items when the billing schedule is invoiced.

- **[Add a Custom Node](https://help.salesforce.com/s/articleView?id=ind.dpe_add_custom_node.htm&release=264.0.0&type=5)**  
    Add a custom node to a Data Processing Engine definition to run domain-specific logic tied to the definition's process type.