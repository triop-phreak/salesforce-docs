---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbb404c92cba32efb9cff61c5b0e733a4ca1db2960c9afc3e6be533cf63236d3
title: Create a Search Index for Service Catalog Action Launcher Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/action_launcher_create_search_index_service_catalog_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.action_launcher_create_search_index_service_catalog_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a9122a96a0a108bfdbce8e98d940dd59012848e1a55f0a9008ed8b8c5a0a513
description: Create a search index to see recommended actions when you configure Action Launcher with a service catalog.
products:
  - Manufacturing
release: "264"
---
# Create a Search Index for Service Catalog Action Launcher Configuration

Create a search index to see recommended actions when you configure Action Launcher with a service catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

1. To open Search Index Builder from the App Launcher, search for and select **Search Index**.
2. To create a search index, click **New**.
3. Select **Advanced Setup**, and then click **Next**.
4. Select the dataspace in which the specific data kit is deployed.
5. Select the **SvcProcProdCatgProdExtrc** data model object for search index configurations, and then click **Next**.
6. Click **Manage Fields**, and select these fields to chunk: Product Catalog, Product Category, Service Process Definition, Product Category Name, Service Process Name, Service Process Description, and Product Category Product.
7. Save your changes, and click **Next**.
8. Drag and drop the Product Catalog field for search filtering.
    
    With search filtering, you can perform a search on a specific set of service processes.
9. Click **Next**.
10. Enter a name in the Search Index Configuration Name field.
    
    The API name generates automatically.
11. Save your changes.