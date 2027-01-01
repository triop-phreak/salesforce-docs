---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6225c8078e4b6b11e2ca484a0f7482873deb33f72e9ca486e9f124633e8d42d1
title: Create Catalog Categories and Subcategories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_cat_subcat.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_cat_subcat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5c1f9e5e3c2bb414038b891c63e36c3d88705184a2bf980656364eb6c9d53e4
description: Organize and group products in your catalog by creating catalog categories and catalog subcategories. Assign products to more than one catalog category and subcategory.
products:
  - Insurance
release: "264"
---
# Create Catalog Categories and Subcategories

Organize and group products in your catalog by creating catalog categories and catalog subcategories. Assign products to more than one catalog category and subcategory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81290e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d81290e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

Use the Categories tab for a hierarchical view of categories. To create a product category, follow these instructions:

1. From the Product Catalog Management app's home page, click **Catalogs**.
2. From the catalogs list view page, click **Insurance Claims Catalog**.
3. Click **Categories**.
4. Click **Create Category**.
5. In the New Category window, enter these field values:
    1. Enter a name and description for the catalog category. For example, Auto Insurance Claims and Insurance Claims Auto Products Category.
        
        The Catalog field is auto-populated with the catalog name.
    2. Select a parent category for the catalog category.
        
        If the category you're creating is the first category in the hierarchy, leave the parent category field blank.
    3. To show the catalog category as a navigational breadcrumb at runtime, select **Show In Menu**.
    4. Enter the sort order of the category in the hierarchy.
        
        The sort order determines the order in which the categories are shown to users as part of the purchase flow.
    5. Enter a category code.
6. Save your changes.
7. You can create more categories from the Categories tab. To update the category order, click **Sort**.
8. To add a subcategory, click next to the category and click **Add Subcategory**.
    1. Enter a name, description, code, and sort order for the subcategory.
        
        The Catalog and Parent Category fields populate automatically.
    2. To show the subcategory as a navigational breadcrumb at runtime, select **Show In Menu**.
9. Save your changes.
10. To reorganize the order in which subcategories appear under a category, click next to a category and click **Update Subcategory Order**.
11. Drag and drop the subcategories into the order you want.
12. Save your changes.