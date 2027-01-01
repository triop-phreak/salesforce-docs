---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51b1c10fabfafff8e54afdfbfd725641ace028b16da750b56ea474a7bc8aa733
title: Review and Assign HR Service Console Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_review_and_assign_hr_service_workspace_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_review_and_assign_hr_service_workspace_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eff2e0eeeb20ef6ce686ba19783c15f1692ecdb30f38e91db7b8429b46c64087
description: Service representatives access HR Service Console in their Salesforce org through supported editions, add-ons, and permissions.
products:
  - Service Cloud
release: "264"
---
# Review and Assign HR Service Console Permissions

Service representatives access HR Service Console in their Salesforce org through supported editions, add-ons, and permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Required Add-Ons

The Service Cloud Employee Hub HR Service Workspace Add-On license is required to access HR Service Console.

## Required Licenses

Assign these licenses to your users:

  
| License Name | License Type | Permission set |
| --- | --- | --- |
| ContextServiceAdminPsl | User | Context Service Admin |
| ContextServiceRuntimePsl | User | Context Service Runtime |
| HrServiceWorkspaceHrPsnl | User | HR Service Workspace HR service personnel |
| IndustriesServiceExcellencePsl | User | Industry Service Excellence |
| KnowledgeUser | User | Einstein Knowledge Creation |
| ProductCatalogManagementAdministratorPsl | User | Product Catalog Management Designer |
| ProductCatalogManagementViewerPsl | User | Product Catalog Management Viewer |
| ProductDiscoveryUserPsl | User | Product Discovery User |

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)