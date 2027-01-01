---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c6d59246c4f99b78613844c0c5cc3bff8f5165eb4be38c9dde2cb94efd3d5f8
title: Enhanced Category Assignment Control in Page Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_10_category_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_category_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebb0c1ea2f5b3eddbe37980793c76486b022c9ca5fb3d04d8c9e4ccab97c22a3
description: Page Designer now offers merchants greater flexibility when assigning landing pages to categories. Previously, assigning a page to a top-level category automatically included all sub-categories, which often required custom development to override. With this new enhancement, merchants can now choose whether to include sub-categories when creating or editing page assignments. This feature allows for more targeted and personalized customer experiences without the need for developer intervention.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enhanced Category Assignment Control in Page Designer

Page Designer now offers merchants greater flexibility when assigning landing pages to categories. Previously, assigning a page to a top-level category automatically included all sub-categories, which often required custom development to override. With this new enhancement, merchants can now choose whether to include sub-categories when creating or editing page assignments. This feature allows for more targeted and personalized customer experiences without the need for developer intervention.

**Where:** This feature applies to B2C Commerce.

**How:** In Business Manager, click App Launcher, and then select **Merchant Tools** | **Site** | **Site** | **Content** | **Page Designer**. Click **New**, select a page layout, and click **Next**.

In the Create New Page window, you can assign one or more categories to the page. Categories are shown in a hierarchical view. If you click the plus sign for a category, it selects that category and all of its subcategories, and changes their plus signs into checkmarks, indicating that they are all selected. If you click the checkmark for the category a second time, it deselects the subcatgories, and changes the category's checkmark into a minus sign, indicating that the top-level category is still selected. Clicking the minus sign for the category a third time deselects the category.

You can individually select and deselect subcategories. If a category or subcategory is already assigned to another page, you cannot assign it to your new page.

You can modify category assignments for an existing page by selecting **Page Settings** | **Assignments**.

#### See Also

- [Copy Components in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_create_plp_pdp_templates.htm&language=en_US)