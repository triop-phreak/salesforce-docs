---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35c1350ba0152627f25887e377cd5b6b3220050613c01f141d864514795af22c
title: Communications Sales Insights Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_sales_insights_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_sales_insights_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3001f79ea44f70ef0b069909e914ed420596e380e09beffd05aa6efcb02683f7
description: Communications Sales Insights needs specific user permissions, add-ons, and org permissions, provisioned in your Salesforce org before you begin.
products:
  - Communications
release: "264"
---
# Communications Sales Insights Requirements

Communications Sales Insights needs specific user permissions, add-ons, and org permissions, provisioned in your Salesforce org before you begin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with Communications Cloud Advanced and Agentforce for Communications.</td></tr></tbody></table>

Requirements vary depending on whether you are using the Salesforce Platform or a managed package deployment.

## User Permissions

The table shows the user permissions Communications Sales Insights needs, and whether each is required for the Salesforce Platform, the managed package, or both.

  
| User Permissions | Salesforce Platform | Managed Package |
| --- | --- | --- |
| DRO Admin User | Required | Not required |
| Data Cloud Architect / Data Cloud Admin | Required | Required |
| Tableau Next Admin | Required | Required |
| Tableau Included App Manager | Required | Required |

## Add-Ons

The table shows the add-ons Communications Sales Insights needs, and whether each is required for the Salesforce Platform, the managed package, or both.

  
| Add-on / Feature | Salesforce Platform | Managed Package |
| --- | --- | --- |
| RevenueLifeCycleManagementAddon | Required | Not required |
| PriceOptimizationMonitoringAddon | Required | Not required |
| CRMUserAddOn | Not required | Required |
| IndustriesOMB2BOrders1000AddOn | Not required | Required |
| EnterpriseProductCatalogPlatformAddOn | Not required | Required |
| TableauEinsteinIncludedAppAddon | Required | Required |
| CdpDataSpaces | Required | Required |
| TableauEinsteinAddOn (Optional) | Required | Required |
| CommunicationsCloudAddOn | Required | Required |
| CommunicationsCloudPlusAddOn / AgentforceForCommunicationsAddOn | Required | Required |
| GenieDataPlatformStarter | Required | Required |

## Org Permissions

Communications Sales Insights needs these org permissions for both the Salesforce Platform and the managed package:

- SemanticAuthoring
- CDPSemanticModel
- CDPSemanticModelQueryUI
- SemanticQuery