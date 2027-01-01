---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ae6cb628547f1c93490c3f5039f4da445e706f313858aedb92f7009eece77b6
title: Assign Static Relationships Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_catalog_static_relationship_assign_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_relationship_assign_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5aa8c9be76cd52d7f7a703f0896476c527ba7aa445fe4f2879e23ed87711d0c
description: After you define static relationships for your catalog, you can associate products with one another. You can then use static relationships in an Einstein Recipe so that Personalization can recommend associated products to your customers. Before you can associate products with one another in a static relationship, you must define the static relationships for your catalog.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Assign Static Relationships Manually

After you define static relationships for your catalog, you can associate products with one another. You can then use static relationships in an Einstein Recipe so that Personalization can recommend associated products to your customers. Before you can associate products with one another in a static relationship, you must define the static relationships for your catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58253e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58253e38 ">To assign static relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58253e38 ">A role with Catalog Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note If you have a large number of products to associate in a static relationship, you can upload a CSV file rather than follow this manual process. For more information, see [Upload Static Relationships](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_relationship_upload.htm&release=264.0.0&type=5 "After you define static relationships for your catalog, you can upload a CSV file to associate products with each other. You can then use static relationships in an Einstein Recipe so that Personalization can recommend associated products to your customers.").

1. In the **Catalog** section of the main navigation, select **Catalog** | **Products**.
2. Select the product you want to associate another product with, and click **Edit**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The product you select is called the anchor product.
3. Click the **Relationships** tab.
4. Click **Add Product** for the static relationship you want to use.
5. To search for the product you want to associate with the anchor product, enter the product name or ID.
6. Select the product from the list of options.
7. Add any additional products you want to associate with the anchor product, using the same static relationship or a different one.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The product association isn’t bidirectional. For example, if product A is the anchor product and you associate product B with it, only product B returns for product A. For product A to also return for product B, you must also associate product A with product B when product B is the anchor product.
8. When you finish, click the **Details** tab.
9. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note When you use the static relationships in an Einstein Recipe, Personalization recommends all associated products for that anchor product.

#### See Also

- [Upload Static Relationships](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_relationship_upload.htm&release=264.0.0&type=5 "After you define static relationships for your catalog, you can upload a CSV file to associate products with each other. You can then use static relationships in an Einstein Recipe so that Personalization can recommend associated products to your customers.")
- [Use a SmartBundle Relationship in an Einstein Recipe](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_smartbundle_relationship.htm&release=264.0.0&type=5 "After you associate categories with each other in a SmartBundle relationship, you can use the SmartBundle ingredient in Einstein Recipes to define which items to recommend with other items. When making recommendations, Personalization considers items from SmartBundle-related categories that customers bought together in the same cart.")