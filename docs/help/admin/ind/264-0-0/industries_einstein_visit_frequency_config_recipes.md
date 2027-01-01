---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5fc29f50904408537b2e057461035848785a1aa9b77fff2b956f23029eddee7
title: Configure Recipes to Map Your Data with the Consumer Goods Schema (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_visit_frequency_config_recipes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_config_recipes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef735dbc05bb6d3c48f9a11fcc39c5afe61cf1443ce78a159707cb9f74d6fe0e
description: Salesforce provides several customizable out-of-the-box recipes.
products:
  - Consumer Goods
release: "264"
---
# Configure Recipes to Map Your Data with the Consumer Goods Schema (Optional)

Salesforce provides several customizable out-of-the-box recipes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

You can update the default recipes if these scenarios occur.

- If your schema deviates from the Consumer Goods (CG) schema.
    - [Scenario 1 - when the data is from a different object](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_config_recipes.htm&release=264.0.0&type=5).
    - [Scenario 2 - when the data is from the same object but contains different column names](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_config_recipes.htm&release=264.0.0&type=5).
- When there’s a change from an existing entity to a custom entity.
- When the data doesn’t load properly.
- An app stopped working due to incorrect data values.

Out-of-the-box Recipes

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important After any update to a recipe, run the data flow again and ensure that all recipes are run in the same order as listed in this table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100405e95">Recipe Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100405e97">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100405e99">Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e95 ">Training Calendar Recipe</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e97 ">Creates the training window and scoring window calendar.</td>
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e99 ">
              <ul>
                <li>Training visit IDs</li>
                <li>Training promotions IDs</li>
                <li> Training calendar</li>
                <li> Training store IDs dataset </li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e95 ">Training Store Calendar</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e97 ">Creates a cross product between the stores and weeks.</td>
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e99 ">Training store calendar dataset</td>
          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e95 ">Sales Features Recipe</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e97 ">Derives sales features, such as sales_change.</td>
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e99 ">
              <ul>
                <li>Sales features</li>
                <li> Unique sales </li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e95 ">Visit Features Recipe</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e97 ">Derives visit-based features, such as num_days_since_last_visit.</td>
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e99 ">Visit features dataset</td>
          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e95 ">Promotion Features Recipe</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e97 ">Derives promotion features, such as the number of products promoted last week.</td>
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e99 ">Promotion features dataset</td>
          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e95 ">Scoring Recipe</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e97 ">Generates the scoring dataset.</td>
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e99 ">Scoring dataset</td>
          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e95 ">Case Features Weekly</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e97 ">Processes the case features weekly.</td>
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e99 ">Weekly case features dataset</td>
          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e95 ">Combining Recipe</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e97 ">Combines the data from all the recipes.</td>
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d100405e99 ">
              <ul>
                <li>Training Features</li>
                <li> Scoring Features </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

Scenario 1: When the Data Is From a Different Object

You have an object that contains data on visits, retail stores, and product promotions. The CG schema requires that the data of each of these parameters be stored in separate objects. To map such an object to the CG schema, edit the training input recipe and then add a load node to import the data. To match the object with the CG schema-required fields, perform either the join, filter, or transform operation.

Scenario 2 - When the Data Is From the Same Object but Contains Different Column Names

The product priority column in the store object is named customer\_priority. This column name is different from the default name (priority) that is provided in the CG schema. To ensure that this object complies with the CG schema, edit the scoring input recipe and add a transform node to rename customer\_priority as priority.

#### See Also

- [Manage Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)
- [Create Datasets from Uploaded CSV Files](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_upload_csv_ui.htm&type=5&language=en_US)