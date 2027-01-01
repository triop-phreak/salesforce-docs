---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47786dec3ef2b2cc061a92412c92e415c3673d9cafbab83b74ac4e1893260793
title: Guiding Service Process Builders Through Service Catalog to Unified Catalog Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_guiding_service_process_builders_through_service_catalog_to_unified_catalog_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_guiding_service_process_builders_through_service_catalog_to_unified_catalog_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87979922e63de87f5094a1a6e33c4d03a7eff1e35a7f4e2b8791905a91b85860
description: Guide service process designers on transitioning service processes from Service Catalog to Unified Catalog. Due to the architectural differences between Service Catalog and Unified Catalog, admins must review existing processes and Unified Catalog’s capabilities to come up with a transition plan that works best for the company.
products:
  - Service Cloud
release: "264"
---
# Guiding Service Process Builders Through Service Catalog to Unified Catalog Migration

Guide service process designers on transitioning service processes from Service Catalog to Unified Catalog. Due to the architectural differences between Service Catalog and Unified Catalog, admins must review existing processes and Unified Catalog’s capabilities to come up with a transition plan that works best for the company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Key Differences

Here are the key differences that admins must take into account when deciding on a transition path.

  
| Concept | Service Catalog | Unified Catalog |
| --- | --- | --- |
| Data model | Service requests and their related attributes aren’t tracked using a restricted set of objects. | Service requests are tracked using standard Salesforce objects such as Case and Incident, and request attributes are tracked in key-value fields. |
| Request intake flows | Generated based on the request intake process but can’t be cutomized. | Generated while designing the request intake process and can be customized. |

There is no out-of-the-box method or template for migrating the processes from Service Catalog to Unified Catalog. Each service process must be recreated in Unified Catalog.

## Key Decisions

- Review the existing service processes in Service Catalog and decide the target request tracking object for each process.
- Decide whether service processes must use Flows or Omniscripts to orchestrate service requests.

#### See Also

- [_Salesforce Help_: Service Process Templates](https://help.salesforce.com/s/articleView?id=ind.uc_service_process_templates.htm&language=en_US)