---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f11b048c3f13543cb003cfb1cede59a49fd2db7ede55c58984c2ec16fff754e0
title: Financial Service Processes Migration to the Unified Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_migration_uc_cntnr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_migration_uc_cntnr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e93c8a44f5d6adab5f6d524e6b68472d7b62d63c3a34a2b44343947d0c8a70b2
description: To migrate service processes from Service Process Studio to the Unified Catalog, make structural changes to your service process definition, data transformations, and API integrations.
products:
  - Financial Services
release: "264"
---
# Financial Service Processes Migration to the Unified Catalog

To migrate service processes from Service Process Studio to the Unified Catalog, make structural changes to your service process definition, data transformations, and API integrations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

Service processes created in Service Process Studio rely on setup objects, the Service Process Connect API, and custom Apex code. The Unified Catalog uses a product-based structure and the Unified Catalog Connect API. A migration bridges the gap between these two frameworks.

The transition involves recreating the original service process definition as a product in the Unified Catalog. As Unified Catalog uses different connect API to create a case for the service process request, you can use Omnistudio Data Mapper to transform intake data into the correct payload format. Finally, the migration updates the underlying Integration Procedure to route case creation requests through the new Unified Catalog API instead of the Service Process Connect API.

- **[Example: Migrate a Service Process to the Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_migration_uc_ex.htm&release=264.0.0&type=5)**  
    Simplify how you manage intake requests by converting your service process definitions in Service Process Studio into standard product records. Manage all your product and service offerings together in one place.