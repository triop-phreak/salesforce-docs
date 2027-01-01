---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 093107f56e6f3ee0938ffea3c677ce97ebc2ec057da16b36e13e0711cf77c4f6
title: Define a SmartBundle Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_einstein_recipe_smartbundle_relationship_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_smartbundle_relationship_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc4c9ceb23c3a6804d29015c8e1ddc22a4e11b05d18f0b31d000ba9d76fae3a9
description: Define SmartBundle relationships to associate categories with one another in your catalog. You can use SmartBundle relationships as ingredients in Einstein Recipes to recommend additional items to your customers. The SmartBundle ingredient considers items from SmartBundle-related categories that customers bought together in the same cart.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Define a SmartBundle Relationship

Define SmartBundle relationships to associate categories with one another in your catalog. You can use SmartBundle relationships as ingredients in Einstein Recipes to recommend additional items to your customers. The SmartBundle ingredient considers items from SmartBundle-related categories that customers bought together in the same cart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91413e42">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91413e42 ">To define a SmartBundle relationship:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91413e42 ">A role with Catalog Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. In the **Catalog** section of the main navigation, select **Catalog** | **Categories**.
2. Select the category and click **Edit**.
3. Click the **Relationships** tab.
4. In the **SmartBundle Relationships** section, click **+Category**.
5. Click **+Category** and type the name of the category you want to associate.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can’t relate a category to its parent category because they already have an inherent hierarchical relationship.
6. Select the category from the list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note SmartBundle relationships are bidirectional. So if you add category B as a SmartBundle relationship to category A, Personalization also adds category A as a SmartBundle relationship to category B.
7. Click the **Details** tab.
8. Save your work.
    
    After you define SmartBundle relationships, you can use them as ingredients in Einstein Recipes.