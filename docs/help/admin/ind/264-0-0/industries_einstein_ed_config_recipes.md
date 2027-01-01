---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4076f86d5b672ffdf2161e7ae3e2adfd593a98d78d545d63a992095c1600e6ea
title: Configure Recipes to Map Your Data with the Consumer Goods Schema (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_ed_config_recipes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_config_recipes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 727a65bc66f80e25bc7e49cbdec5c53d1db02b853ea952a91800343655cc0ba3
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
    - [Scenario 1 - when the data is from a different object](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_config_recipes.htm&release=264.0.0&type=5).
    - [Scenario 2 - when the data is from the same object but contains different column names](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_config_recipes.htm&release=264.0.0&type=5).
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38255e105">Recipe Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38255e108">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38255e111">Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e105 ">POS Recipe</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e108 ">Loads data from an external connection into a dataset that is consumed to
              generate predictions.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e111 ">POS dataset</td>

          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e105 ">Training Calendar Recipe</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e108 ">Generates a dataset that is related to the calendar, such as year week, week
              start date, and end date. These dates are within the training window range from the
              current date to the previous six months.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e111 ">
              <ul>
                <li>Calendar dataset</li>

                <li> Visit IDs</li>

                <li> Promotion IDs</li>

                <li> Store-product IDs </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e105 ">Training Input Recipe</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e108 ">Generates a dataset by using the output of calendar recipes to filter visits
              and promotions. It creates output datasets filtered for the past six months.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e111 ">
              <ul>
                <li>Visit</li>

                <li>Promotions</li>

                <li>Retail Store </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e105 ">Training Feature Set Recipe</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e108 ">Performs all aggregations, computes the lead on a dataset from the previous
              recipe’s datasets, and creates a join of that data with the product, store, and week
              datasets.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e111 ">De-normalized dataset for training the model</td>

          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e105 ">Scoring Calendar Recipe</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e108 ">Generates a dataset that is related to the calendar, such as year week, week
              start date, and end date. The dates are within the training window range including
              the past three months and the next three months.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e111 ">Calendar dataset for scoring window</td>

          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e105 ">Scoring Input Recipe</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e108 ">Generates a dataset by using the output of calendar recipes to filter visits
              and promotions. It creates output datasets filtered for the past three months and
              the next three months.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e111 ">
              <ul>
                <li>Visit dataset</li>

                <li> Promotions dataset</li>

                <li> Retail store dataset </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e105 ">Scoring Feature Set Recipe</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e108 ">Performs all aggregations, computes the lead or lag on a dataset from the
              previous recipe’s datasets, and creates a left-join of that data with the product,
              store, and week datasets.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d38255e111 ">De-normalized dataset for scoring the model</td>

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