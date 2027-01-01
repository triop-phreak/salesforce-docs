---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8804457fb356e08c6e4c99724170a3883f0523106d27e6278a01becfe29c179a
title: Enable Context Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6c188e9bc57422307b4444fd6f78b6e3e3a4126d16697436b4ffe3533792378
description: Simplify the sharing and consumption of business application data using Context Service. Acting as a generic module, Context Service forms a layer between applications and procedures, enabling easy retrieval and use of data across various industry clouds. Context definitions ensure efficient data access at every step of the process. A context definition defines the relationship between the nodes and the attributes within each node.
products:
  - Revenue Cloud
release: "264"
---
# Enable Context Services

Simplify the sharing and consumption of business application data using Context Service. Acting as a generic module, Context Service forms a layer between applications and procedures, enabling easy retrieval and use of data across various industry clouds. Context definitions ensure efficient data access at every step of the process. A context definition defines the relationship between the nodes and the attributes within each node.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

Your users can use nodes and attributes to easily access the relevant data from the mapped data source. Salesforce products offer predefined context definitions based on their use case. See [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US).

To grant users access to Context Service objects and features, see [Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&language=en_US).

You can extend a standard definition and build on top of it. The extended definition preserves the components such as nodes, attributes, and mappings from the source standard definition. Preserving the standard components saves the time and effort required for duplicating the components. In addition, extended context definitions are automatically upgraded to their latest version. If automatic sync fails, the Sync button is enabled on the context definition’s details page. See [Upgrade](https://help.salesforce.com/s/articleView?id=ind.revenue_lifecycle_mgmt_upgrade.htm&type=5&language=en_US).

To ensure efficient data access to the pricing procedures used in Transaction Management and Transaction Management APIs, create context definitions. See [Extend Sales Transaction Context.](https://help.salesforce.com/s/articleView?id=ind.qocal_extend_and_use_sales_transaction_context_definition.htm&type=5&language=en_US)