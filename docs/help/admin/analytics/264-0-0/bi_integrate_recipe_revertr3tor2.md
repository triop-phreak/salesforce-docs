---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70f2dae5aecbbe04b8ea80d28e590e0843d569550f4eb8a02979f61e7e32892e
title: Revert a Data Prep Recipe to Data Prep Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_recipe_revertr3tor2.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_revertr3tor2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05da49b040221cd873d309f9cde8fea120014650a37ee041aff1d05b40cc2f38
description: By default, when you open a Data Prep Classic recipe, it upgrades to and opens in Data Prep. If the upgraded version has any issues, you can revert it to the Data Prep Classic version. The recipe reverts to the last saved Data Prep Classic version. CRM Analytics also creates a copy of the Data Prep recipe so you don’t lose changes made in Data Prep.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Revert a Data Prep Recipe to Data Prep Classic

By default, when you open a Data Prep Classic recipe, it upgrades to and opens in Data Prep. If the upgraded version has any issues, you can revert it to the Data Prep Classic version. The recipe reverts to the last saved Data Prep Classic version. CRM Analytics also creates a copy of the Data Prep recipe so you don’t lose changes made in Data Prep.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196631e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196631e44 ">To manage and create a recipe:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196631e44 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>
          </tr>
        </tbody>
      </table>

1. In CRM Analytics, click **Data Manager** in the left pane.
    
    Data manager opens in a new browser tab.
2. In Data Manager, click **Dataflows & Recipes**.
3. In the Dataflows & Recipes tab, click **Recipes**.
    
    The Recipes subtab displays a list of existing recipes created in either Data Prep or Data Prep Classic.
4. To revert a Data Prep recipe to Data Prep Classic, click the actions button (![Action Menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_replication_actions_button.png)) to the right of the recipe, and then click **Revert to Data Prep Classic Recipe**.
    
    The Revert to Data Prep Classic Recipe option appears only for recipes that were created with Data Prep Classic and upgraded to Data Prep.
    
    ![The dropdown shows multiple tasks that you can perform on the recipe.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_recipe_list.png)
    
    The reverted recipe opens in Data Prep Classic. This recipe version is the last saved recipe in Data Prep Classic—the one that was previously upgraded to Data Prep. This version doesn’t contain changes made with Data Prep.
5. When you’re done, save the recipe in Data Prep Classic.
    
    The Recipes subtab shows two versions of the recipe, one Data Prep Classic version (the reverted one) and one Data Prep version (a backup copy). Both recipes have the same name. The recipe with the Information icon (![Information icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_icon_information.png)) is the Data Prep Classic version.
    
    ![The Recipes subtab shows two copies of the Opportunities (Clean) recipe. One has an information icon to indicate that is the R2 version.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_recipe_R2andR3list.png)
6. To distinguish the two recipes, rename the Data Prep recipe. To change the name, edit it and rename it in Data Prep.
    
    Both recipes also write to the same dataset. The dataset updates each time you run either recipe. Lenses and dashboards based on this dataset show the latest data based on the last run recipe.
7. To edit the Data Prep Classic recipe in Data Prep Classic, click the actions button (![Action Menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_replication_actions_button.png)) to the right of the recipe, and then click **Open with Data Prep Classic**.
    
    The Open with Data Prep Classic option appears only for recipes reverted to Data Prep Classic.
    
    ![The Open with Data Prep Classic option appears only for recipes created with Data Prep Classic, but later opened and saved with Data Prep.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_recipe_openDataPrepClassicRecipe.png)
8. To edit the Data Prep Classic recipe with Data Prep, click the actions button (![Action Menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_replication_actions_button.png)) to the right of the recipe, and then click **Edit**.
    
    After you save the recipe in Data Prep, the recipe upgrades to Data Prep. You no longer see the Information icon because it’s no longer a Data Prep Classic recipe. If you didn’t rename the previous Data Prep recipe, you now have two Data Prep recipes with the same name.
    
    ![The Recipes subtab now shows two recipes with the name Opportunites (Clean).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_recipe_R2andR3Duplicates.png)
    
    If needed, you can revert the latest Data Prep recipe to Data Prep Classic.