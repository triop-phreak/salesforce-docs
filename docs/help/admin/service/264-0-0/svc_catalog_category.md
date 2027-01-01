---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58684c1f90fed34f496386118797b376bac8633533101567e883cbff893e9df0
title: Create a Catalog Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_catalog_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_catalog_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48cf95cd71edf604a60bb488f5f8a82609ce1ad27cac212f0f28deae1cdf086f
description: A catalog category represents groups of catalog items in Service Catalog. Catalog categories are used only in Service Catalog. Organizing catalog items under a catalog category makes those catalog items viewable in Aura.
products:
  - Service Cloud
release: "264"
---
# Create a Catalog Category

A catalog category represents groups of catalog items in Service Catalog. Catalog categories are used only in Service Catalog. Organizing catalog items under a catalog category makes those catalog items viewable in Aura.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You can organize categories under a primary category. In Service Catalog, you can create up to 200 categories: 100 primary categories and 100 secondary categories.

1. From Setup, in the Quick Find box, enter Service Catalog, and under Process Automation, select **Service Catalog**, and then select **Catalog Settings**.
2. On the Catalog Categorization Method dropdown, select **Catalog Categories**.
3. Click Categories Builder. The Service Catalog Builder appears.
4. To create a catalog category, click **New Catalog Category**.
5. Enter a name, select a parent category (if applicable), and upload an optional image.
    
    We recommend that uploaded images are in 2:12 aspect ratio.
    
    A category can have only one parent category; you can’t nest parent categories.
6. Save your work.

When a category is created, it’s always visible in Service Catalog. A category is visible in the Service community only when it’s active and at least one item is visible to the user.

You can edit and delete created catalog categories. You can delete a catalog category in Service Catalog only if it has no assigned catalog items. When all items are removed, a category can be deprecated and hidden from the UI, but still available for reporting.