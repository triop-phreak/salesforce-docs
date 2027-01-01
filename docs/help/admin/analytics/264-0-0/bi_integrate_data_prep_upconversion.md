---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 707e063083613eff7ee7949742ab4f318484db330fde983b5fd4dd5ed724ea1d
title: Convert a Dataflow to a Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_upconversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_upconversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b973c4bb6979556dc31a0d7d6d6a1a4e08610faeb190a85c5d2184a5fa4c7aee
description: To use joins, aggregates, and sentiment detection in Data Prep, convert your dataflows to recipes. However, if your dataflow achieves your desired outcome, there’s no need to convert it, and you can continue using it. But consider using recipes for new Data Prep jobs because they offer more features.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Convert a Dataflow to a Recipe

To use joins, aggregates, and sentiment detection in Data Prep, convert your dataflows to recipes. However, if your dataflow achieves your desired outcome, there’s no need to convert it, and you can continue using it. But consider using recipes for new Data Prep jobs because they offer more features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180102e67">Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180102e67 ">To convert a dataflow to a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180102e67 ">
              <p>Edit CRM Analytics Dataflows</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Edit Dataset Recipes</p>
            </td>


          </tr>
        </tbody>
      </table>

Before you convert a dataflow, keep these considerations in mind.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)

Warning The conversion tool doesn’t guarantee a fully automated conversion. After conversion, identify and address issues and validate the business logic.

- Recipes don’t support some dataflow parameters or have implementation differences that require review or modification. See [Dataflow Conversion Mapping](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_upconversion_specs.htm&type=5&language=en_US).
- Conversion creates one recipe per dataflow. You can convert a dataflow multiple times. Each conversion replaces the previous recipe. If you want to keep a converted recipe, save it as a new recipe to avoid overwriting it.
- The original dataflow and its sync schedule are unchanged.
- You don’t need a dataflow to create a recipe. See [Create a Recipe with Data Prep](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_create.htm&type=5&language=en_US).

1. In Data Manager (Legacy), select **Convert to Recipe** from the dataflow’s dropdown menu.
    
    ![Shows Convert to Recipe option appears in dataflow dropdown.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_data_prep_upconversion.png)
    
    Conversion requires a valid dataflow with available input data sources. Only convert dataflows that have run successfully recently. Don’t convert an invalid dataflow.
2. View the new recipe.
    
    Review and address any warnings and errors, as indicated by the ![The node warning icon, an orange triangle with an exclamation mark in the center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_data_prep_recipe_warning_icon.png) and ![The node error icon, a red circle with a diagonal red line through the center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_data_prep_recipe_error_icon.png) icons against nodes and in the recipe editor header.
3. Save and run the recipe.
4. Compare the converted recipe’s output datasets, which have “\_df2R3” appended to their names, to the dataflow’s datasets.
5. Replace the dataflow with the recipe.
    1. To have your dashboards and references use the recipe’s datasets, change the recipe’s output dataset API names to match the dataflow’s dataset API names. Alternatively, update your dashboards and other references to use the recipe dataset names.
    2. Unschedule the dataflow and schedule the recipe.
    3. Consider deleting the dataflow’s datasets.

- **[Dataflow Conversion Mapping](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_upconversion_specs.htm&release=264.0.0&type=5)**  
    During conversion, dataflow functionality is mapped to similar recipe functionality. Consider the mapping specifications when evaluating the conversion of your dataflows to recipes.