---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66a8ec412ab051b1d32dbc3fb7e17cdfab4f5b0b448d6fc08797e54c8d7ced63
title: Use a Static List in an Einstein Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_einstein_recipe_static_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_static_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f21278a35aa345e77f3aca69cd02f20defcd04c46295f08ff95ba0594a3d498
description: Use static lists that you create in Einstein Recipes as exclusions, inclusions, or boosters.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Use a Static List in an Einstein Recipe

Use static lists that you create in Einstein Recipes as exclusions, inclusions, or boosters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25733e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25733e38 ">To create a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25733e38 ">A role with Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. Create a static list of products in a CSV file and upload it so you can use it in an Einstein Recipe. For more information, see [Create a Static List](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_list_create.htm&release=264.0.0&type=5 "Use the StaticList tag to group products together in a static list. You can upload a comma-separated values (CSV) file of products to a static list, and then use that list in Einstein Recipes as an exclusion, inclusion, or booster.").
2. In the **Machine Learning** section of the navigation pane, select **Einstein Recipes**.
3. Click **New Recipe**.
4. Enter a **Name**.
5. Click **Add Ingredient** and select an ingredient.
6. To add a static list as an exclusion, click **Exclusions**, click **Add exclusion**, and select **Product List** from the list.
7. To add a static list as an inclusion, click **Exclusions**, click **Add exclusion**, select **Product List** from the list, and then click **Include**.
8. To add a static list as a booster, click **Boosters**, click **Add Booster**, and select **Product List** from the list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can only use a static list as a booster when recommending a product, article, or blog post.
9. Click **Save**.