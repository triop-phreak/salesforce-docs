---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4008bac2262634e39edb3ad3201591d42f869740d59ea16d6f8c387191403094
title: IT Hardware Asset Management Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_hw_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_hw_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a66163074625a7c3098f6ddffc1c9587405589ac8dbede4eb575b7ec0a44a501
description: When you manage your internal IT asset inventory, such as employee laptops and phones, use an asset-first data model to streamline fulfillments, returns, and lifecycle management. Use the IT Asset Management suite's integration and automation features to process large-scale transitions, synchronize records, and orchestrate lifecycles with proactive assistance.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# IT Hardware Asset Management Overview

When you manage your internal IT asset inventory, such as employee laptops and phones, use an asset-first data model to streamline fulfillments, returns, and lifecycle management. Use the IT Asset Management suite's integration and automation features to process large-scale transitions, synchronize records, and orchestrate lifecycles with proactive assistance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Historically, asset tracking relied on the [Field Service](https://help.salesforce.com/s/articleView?id=service.fs_overview.htm&type=5&language=en_US) data model, which used a serialized product to link inventory to an asset. Because you circulate IT assets internally instead of selling them, the asset-first data model eliminates the dependency on serialized products. Link assets directly to fulfillment, return, and lifecycle entities.

## Automate and Integrate Asset Workflows

Orchestrate the complete lifecycle of your internal hardware assets with standardized workflows. Centralized automation features help your IT department save time and maintain accurate inventory records.

- **Asset-Based Inventory**: Track hardware stock across locations in real time. Link assets directly to a product item record to track granular quantities. Monitor state-based balances like Quantity Available, Quantity Allocated, Quantity In Transit, Quantity Damaged, and Quantity On Hold. Granular tracking prevents fulfillment delays and avoids over-promising assets.
- **Asset Lifecycle Management**: Coordinate end-to-end lifecycle workflows directly within your Salesforce org. IT teams manage hardware requests, sourcing, deployment, maintenance, refresh, reclaim, and secure disposal. Standardized workflows include connected tracking for Fulfillment Orders, Return Orders, and Disposal Orders.
- **Bulk Actions**: Perform critical lifecycle transitions on a selected group of assets simultaneously. Reclaim, refresh, and dispose of large groups of assets with a few clicks by using batch processing. Run rapid bulk updates from an asset list view or an uploaded CSV file.
- **Asset to Configuration Item Sync**: Keep your IT Asset Management (ITAM) and Configuration Management Database (CMDB) records perfectly aligned. Event-driven, bidirectional synchronization updates records at the field level. Field mapping resolves data conflicts, eliminates manual data entry, and reduces data drift.
- **IT Asset Management**: Orchestrate asset lifecycles with proactive, conversational assistance. Launch agent templates built for custom ITAM goals. Fulfillers and employees interact with specialized tools like the Sourcing Agent to automate hardware allocation.

#### See Also

- [IT Hardware Asset Management Prerequisites](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_hw_prereqs.htm&release=264.0.0&type=5 "Complete these requirements before you manage internal IT asset lifecycles.")
- [IT Hardware Asset Management Permissions for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_hw_perms.htm&release=264.0.0&type=5 "Salesforce admins assign permission sets or permission set groups to users based on their roles in the IT service and asset management team. Use these permissions to manage internal IT asset lifecycles and track financial data.")
- [IT Hardware Asset Management Workflows](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_hw_workflows.htm&release=264.0.0&type=5 "Orchestrate the complete lifecycle of your internal hardware assets with standardized workflows. Save time and maintain accurate inventory records when you run bulk updates, fulfill new requests, reclaim devices, refresh devices, ensure compliant disposal, and synchronize data with your Configuration Management Database (CMDB).")