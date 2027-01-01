---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 081598bd7bec8d9e757d944edfc9a08d2df4e30ba7c3238203c3553ac3bfe83d
title: Get Started with IT Asset Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a56d49fea6481675a8166ec8707a3b639eee59ea56cffd0a246f6514dabfdd91
description: Manage your internal IT asset inventory, including employee laptops and phones, from a centralized platform. Orchestrate the complete hardware lifecycle with standardized workflows and automation to maintain accurate records and save time.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Get Started with IT Asset Management

Manage your internal IT asset inventory, including employee laptops and phones, from a centralized platform. Orchestrate the complete hardware lifecycle with standardized workflows and automation to maintain accurate records and save time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Standardize your processes and use automation to manage these core pillars:

- **Asset Inventory**: Track devices currently in stock or assigned to users.
- **Asset Lifecycle**: Manage transitions from initial request to final reclamation.
- **Asset 360**: Maintain a chronological audit trail of all asset state changes.
- **Analytics**: Monitor capacity and usage trends by using consumption metrics.
- **Integrations**: Synchronize your managed assets with your Configuration Management Database (CMDB).

- **[Get Started with IT Hardware Asset Management](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_hw_parent.htm&release=264.0.0&type=5)**  
    Manage your internal IT hardware inventory from a centralized app. IT Hardware Asset Management introduces an asset-first data model to streamline fulfillments, returns, and lifecycles. This model operates independently of the Field Service data model.
- **[Asset Eligibility Framework](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_eligibility_prnt.htm&release=264.0.0&type=5)**  
    Protect subscription tracking and multi-domain data integrity by enforcing hardware validation across your asset clouds. Tag active records by using the `IsItHardwareAsset` field to prevent background processes from impacting non-IT asset classes. Turn on global enforcement only after auditing your data, as batch failures automatically block lifecycle operations across sourcing, reclamation, disposal, and depreciation.
- **[Permissions and Prerequisites for IT Hardware Asset Management](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_permissions.htm&release=264.0.0&type=5)**  
    Before you manage internal IT asset lifecycles, make sure that your org meets system requirements and assigns proper user access. Review the features, platform licenses, and permission sets needed to implement this functionality.
- **[Manage IT Hardware Inventory Locations and Rollups](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_inventory_parent.htm&release=264.0.0&type=5)**  
    Configure stockrooms or storage sites as inventory locations to track devices and status-driven quantity rollups. Reserve assets for upcoming requests with soft reservations to prevent double-booking before picking physical devices. Track real-time state changes directly on an asset timeline. Establish event-driven, bidirectional synchronization to align records with your Configuration Management Database (CMDB).
- **[Manage IT Service Delivery with Service Requests](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_svc_req_parent.htm&release=264.0.0&type=5)**  
    Fulfill routine IT service requests, such as system access and hardware provisioning. Transition from standard cases to purpose-built service requests to simplify hardware lifecycle workflows. Centralize tracking on service requests to help admins manage inventory updates, track physical movements, and maintain an audit trail.
- **[Source Requested Hardware](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_source_hw.htm&release=264.0.0&type=5)**  
    Source requested hardware items from inventory locations to fulfill employee requests and maintain accurate inventory records. Reserve assets to secure stock and prevent double-booking while warehouse teams pick devices.
- **[Manage Hardware Fulfillment Orders](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_fulfillment.htm&release=264.0.0&type=5)**  
    Coordinate the hardware fulfillment lifecycle to reserve, track, and deploy internal IT assets to employees. Link serialized devices directly to fulfillment orders to establish a clear chain of custody. Maintain a reliable audit trail for all stockroom reservations. Track real-time shipping updates when hardware leaves an inventory location. Automatically update asset statuses throughout deployment.
- **[Manage IT Asset Reclaims](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_reclaims_parent.htm&release=264.0.0&type=5)**  
    Track returned devices from employees and automate inventory updates. Standardized return workflows support employee offboarding and hardware refreshes.
- **[IT Hardware Asset Lifecycles and Synchronization](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_lifecycle_parent.htm&release=264.0.0&type=5)**  
    Learn how to track hardware asset lifecycles and synchronize asset data with your CMDB.
- **[Manage Hardware Asset Disposals](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_disposal_parent.htm&release=264.0.0&type=5)**  
    Learn how to dispose of IT hardware securely and maintain compliance through disposal orders, vendor certificates, and audit trails.
- **[Advanced Topics](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_lifecycles.htm&release=264.0.0&type=5)**  
    Track and protect your internal IT assets, like laptops and phones, directly within your org. Fulfill incoming requests from active stockrooms with the Sourcing Agent. Run custom batch jobs to transition large groups of devices with just a few clicks. To maintain an accurate record, compare your managed assets against entitlements and monitor daily usage trends.