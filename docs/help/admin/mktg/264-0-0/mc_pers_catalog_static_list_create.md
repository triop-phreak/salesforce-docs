---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c78ace144fb30b482d8866432969fa6047d65f6c6a415c3daa188c9e886ff6e5
title: Create a Static List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_catalog_static_list_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_list_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65226e199f742bba1ea3d2a7420fb1b4216797d80c5ea8465c14c2399f221a82
description: Use the StaticList tag to group products together in a static list. You can upload a comma-separated values (CSV) file of products to a static list, and then use that list in Einstein Recipes as an exclusion, inclusion, or booster.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Static List

Use the StaticList tag to group products together in a static list. You can upload a comma-separated values (CSV) file of products to a static list, and then use that list in Einstein Recipes as an exclusion, inclusion, or booster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13907e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13907e38 ">To create a static list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13907e38 ">A role with Catalog Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. Create a CSV file by entering “products” into cell A1 and, starting at cell A2, the product IDs for each product to associate (or disassociate) with the StaticList tag.
2. From the main navigation, select **Settings** | **Catalog and Profile Objects**.
3. Click the **+** beside **Catalog Object Types**.
4. Enter “StaticList” as the **Name** and “Product List” as the **Label**.
5. Turn on the **Enabled** option.
6. Click **Save**.
7. Refresh your browser.
8. In the **Catalog** section of the main navigation, select **Catalog** | **Product Lists**.
9. Click **Upload Product List** in the upper right corner.
10. In the **Upload New Product List** dialog, enter a tag ID.
11. If you’re removing the tag from the list of products, select **Remove tag from items**.
12. Click **Upload Product List**.
13. Click **Select files** to locate and select your CVS file, or drag the file within the dotted lines of the dialog.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_example.png)

Example

![Create a static list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_catalog_static_list_create.png)

#### See Also

- [Catalog Objects](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object.htm&release=264.0.0&type=5 "Catalog objects and their relationships define the structure of your catalog. Personalization uses catalog objects to interpret and understand customer engagement and affinities. Examples of catalog objects include products, articles, blog posts, categories, brands, styles, and features. Personalization includes several built-in catalog objects, and you can create custom ones to meet your specific needs.")
- [Einstein Recipes](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe.htm&release=264.0.0&type=5 "Einstein Recipes are Personalization's machine learning algorithms. With Einstein Recipes, you can create configurable algorithmic strategies to present each customer with customized product and content recommendations throughout your various channels. You can use Einstein Recipes to support specific scenarios, such as cross-sells, content promotions, and trending products.")