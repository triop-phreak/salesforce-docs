---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 805ede30219e601dbb68210b4ef22d971539f81219cbbb269dc0a4ed7f10f3a3
title: Define Static Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_catalog_static_relationship_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_relationship_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c2040a3e95e069f1119dd5145b24100dd47267896883a6a947ab85f09914a23
description: Define static relationships to associate products with one another in your catalog. You can use static relationships as ingredients in Einstein Recipes to help determine which additional related products to recommend to your customers.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Define Static Relationships

Define static relationships to associate products with one another in your catalog. You can use static relationships as ingredients in Einstein Recipes to help determine which additional related products to recommend to your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83966e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83966e38 ">To define a static relationship:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83966e38 ">A role with Catalog Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

Typically, you define static relationships according to how the products relate to each other. For example, you can create an "Accessories" static relationship, and use it to associate certain shoes with a particular dress. You can also use that "Accessories" static relationship to associate a keyboard, mouse, and several monitors with a particular laptop. And a “Parts” static relationship can associate ball bearings with a washing machine, or a roll of tape with a tape dispenser.

1. From the main navigation, select **Settings** | **Catalog and Profile Objects**.
2. In the Static Relationship Names section, enter the **Name** and click **Add Relationship Name**.
3. Add any additional static relationships.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can define up to 10 static relationships per dataset.
4. Save your work.

#### See Also

- [Assign Static Relationships Manually](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_relationship_assign_manually.htm&release=264.0.0&type=5 "After you define static relationships for your catalog, you can associate products with one another. You can then use static relationships in an Einstein Recipe so that Personalization can recommend associated products to your customers. Before you can associate products with one another in a static relationship, you must define the static relationships for your catalog.")
- [Upload Static Relationships](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_relationship_upload.htm&release=264.0.0&type=5 "After you define static relationships for your catalog, you can upload a CSV file to associate products with each other. You can then use static relationships in an Einstein Recipe so that Personalization can recommend associated products to your customers.")
- [Use a SmartBundle Relationship in an Einstein Recipe](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_smartbundle_relationship.htm&release=264.0.0&type=5 "After you associate categories with each other in a SmartBundle relationship, you can use the SmartBundle ingredient in Einstein Recipes to define which items to recommend with other items. When making recommendations, Personalization considers items from SmartBundle-related categories that customers bought together in the same cart.")
- [Catalog Objects](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object.htm&release=264.0.0&type=5 "Catalog objects and their relationships define the structure of your catalog. Personalization uses catalog objects to interpret and understand customer engagement and affinities. Examples of catalog objects include products, articles, blog posts, categories, brands, styles, and features. Personalization includes several built-in catalog objects, and you can create custom ones to meet your specific needs.")
- [User Profile Objects](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_user_profile_object.htm&release=264.0.0&type=5 "Gain a deeper understanding of your users by creating user profile objects.")