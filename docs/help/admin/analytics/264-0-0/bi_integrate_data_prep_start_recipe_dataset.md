---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edbfad1685d0aaee2769e8a8caa41dfce5323930ce9d3814795a72b02357a4bf
title: Create a Recipe with Data Prep Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_start_recipe_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_start_recipe_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0be897082707c05dbf1c8aae29dfe79286392a36cfc9a2e32356e3342fad8f46
description: Use a Data Prep Classic recipe to transform data before loading it into a dataset. Only Government Cloud users can create recipes with Data Prep Classic. All other users, including those using Government Cloud Plus, must use Data Prep to create recipes.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create a Recipe with Data Prep Classic

Use a Data Prep Classic recipe to transform data before loading it into a dataset. Only Government Cloud users can create recipes with Data Prep Classic. All other users, including those using Government Cloud Plus, must use Data Prep to create recipes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204214e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204214e47 ">To create a recipe:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204214e47 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note To start creating a Data Prep recipe, see [Create a Recipe with Data Prep](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_create.htm&release=264.0.0&type=5 "Use a Data Prep recipe in CRM Analytics to clean, transform, and enrich data before loading it into one or more targets. Preview your results as you build the recipe to confirm that the logic is correct.").

1. In CRM Analytics, click the gear icon (![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataflowmanager_gear_icon.png)) and then click **Data Manager** to open the data manager.
    
    The data manager opens in a new browser tab.
2. In the data manager, click the Dataflows & Recipes tab.
3. In the Dataflows & Recipes tab, click the Recipes subtab.
    
    The Recipes subtab displays a list of your existing recipes.
    
    ![Data Prep lists existing recipes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_recipe_dataprep.png)
4. Click **Create Recipe**.
5. From the list of datasets, select the one that contains the data you want to prepare. Alternatively, you can click the **Connected Data** tab to select a connected object if your org has Data Sync enabled.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Make sure the connected object that you select has synced and completed at least once.
    
    You are prompted to enter a name for the recipe.
6. Enter a recipe name and then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note The recipe name you enter here is also used for the target dataset name.
    
    The recipe page opens, displaying a preview of the data from your selected dataset or connected object.