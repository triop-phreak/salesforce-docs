---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aafdd5619afe1a56a55aab964f48dd09432384a7a778067e51aced44142d5e87
title: IT Hardware Asset Management Permissions for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_hw_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_hw_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54f22c75e625351d11f08f3b274cff0533ac66552c38a58d199b6a0d12e9a7bb
description: Salesforce admins assign permission sets or permission set groups to users based on their roles in the IT service and asset management team. Use these permissions to manage internal IT asset lifecycles and track financial data.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# IT Hardware Asset Management Permissions for IT Services

Salesforce admins assign permission sets or permission set groups to users based on their roles in the IT service and asset management team. Use these permissions to manage internal IT asset lifecycles and track financial data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Assign permissions in two ways.

  
| Option | What it Provides | How to Assign |
| --- | --- | --- |
| Permission sets | Access to specific objects, fields, and features. | Add permission sets to users individually based on their role. |
| Permission set groups | A bundled set of related permission sets aligned to a role | Assign a permission set group to the user for role-based access. |

## Permission Sets

These permission sets are available for IT Hardware Asset Management.

 
| Permission Set | Description |
| --- | --- |
| Hardware Asset Management Asset Manager | Track deployed assets, manage lifecycles, initiate disposal orders, and upload Certificates of Disposal for compliance. |
| Hardware Asset Management Inventory Manager | Oversee physical stockrooms, evaluate hardware condition, manage fulfillment and return orders, and update asset statuses. |
| Hardware Asset Management Inventory Auditor | Verify organizational and regulatory compliance by ensuring disposed hardware has valid Certificates of Disposal. |
| Hardware Asset Management Finance Manager | Manage financial and depreciation data tied to disposed assets. |
| Hardware Asset Management IT Fulfiller | Manage the intake, review, and fulfillment of hardware requests, including new hardware, reclaims, and refreshes. |
| Hardware Asset Management Procurement | Manage external hardware purchasing, view purchase orders, and consolidate primary purchase orders. |
| ITAM Community User | Raise hardware requests from the self-service portal. |
| IT Service Configuration Item Type Manager | Create and edit configuration item (CI) types and configure Identification Rules to identify CIs during discovery and sync operations. |
| IT Service Configuration Item and Asset Discovery Manager | Create, manage, and view CIs, CI types, and related relationships within the Configuration Management Database (CMDB). |
| IT Service Configuration Item Reader | View configuration items. To view related records, also assign the IT Service Related Records Reader permission set. |
| IT Service Related Records Reader | View related records, such as incidents, problems, change requests, and releases. To view configuration items, also assign the IT Service Configuration Item Reader permission set. |

## Permission Set Groups

To simplify role-based access, use predefined permission set groups.

 
| Permission Set Group | Description |
| --- | --- |
| Hardware Asset Management Asset Manager | Track total deployed assets, manage lifecycles, initiate disposal orders, and upload Certificates of Disposal for compliance. |
| Hardware Asset Management Inventory Manager | Oversee physical stockrooms, evaluate hardware condition, manage fulfillment and return orders, and update asset statuses. |
| Hardware Asset Management IT Fulfiller | Manage the intake, review, and fulfillment of hardware requests, including new hardware, reclaims, and refreshes. |
| Hardware Asset Management Inventory Auditor | Verify organizational and regulatory compliance by ensuring disposed hardware has valid Certificates of Disposal. |
| Hardware Asset Management Finance Manager | Manage financial and depreciation data tied to disposed assets. |
| Hardware Asset Management Procurement | Manage external hardware purchasing, view purchase orders, and consolidate primary purchase orders. |
| ITAM Community User | Raise hardware requests from the self-service portal. |