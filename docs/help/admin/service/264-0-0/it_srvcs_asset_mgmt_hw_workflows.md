---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb3c494ebeb6c3967088e3faf5a4c8f1a9e9e959443170560fd314abbb53f3dc
title: IT Hardware Asset Management Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_hw_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_hw_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d035a2fa34b7e79a24fc1b1bb90847e99b2520789badc7b2608b8e1e1a9215dc
description: Orchestrate the complete lifecycle of your internal hardware assets with standardized workflows. Save time and maintain accurate inventory records when you run bulk updates, fulfill new requests, reclaim devices, refresh devices, ensure compliant disposal, and synchronize data with your Configuration Management Database (CMDB).
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# IT Hardware Asset Management Workflows

Orchestrate the complete lifecycle of your internal hardware assets with standardized workflows. Save time and maintain accurate inventory records when you run bulk updates, fulfill new requests, reclaim devices, refresh devices, ensure compliant disposal, and synchronize data with your Configuration Management Database (CMDB).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

IT Hardware Asset Management introduces an asset-first data model to streamline fulfillments, returns, and lifecycle management. Use these workflows to manage your IT inventory:

- Run bulk lifecycle actions to process bulk reclaims, refreshes, and disposals efficiently. Filter and select up to 200 assets directly from the Asset List View, or upload a CSV file to process up to 10,000 records. The system asynchronously updates asset statuses, triggers portal intake emails, and logs the updates in the Asset Timeline.
- Fulfill new hardware requests to manage the logistics of providing new devices when an employee submits a service request. Plan the fulfillment method and select an origin stockroom to generate a fulfillment order and fulfillment order line items. The asset status shifts from Reserved to In Transit, and becomes Assigned or In Use upon receipt.
- Process asset reclamations and returns to reclaim a device when an employee offboards or refreshes their hardware. Designate a destination stockroom and create a return order and return order line item. Track the asset as its status shifts to Pending Reclaim, updates to In Transit, and eventually becomes Reclaimed when the inventory manager receives it.
- Manage disposal and compliance to dispose of end-of-life hardware securely and maintain compliance. Initiate a disposal order, add retired assets, and create a Certificate of Disposal record. Attach the proof file from your external vendor, link the assets, and mark it verified to update the assets to Disposed.
- Synchronize assets to configuration items (CI) to prevent data drift by automatically pushing field-level changes between the IT Asset Management repository and the CMDB. Configure field mapping rules to define whether the asset or the CI is the source of truth for specific data points.