---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7af16b7b7d0a278566e9564cb5297b05b2c7a6678320ecb2985b082f3b8f703c
title: Recipes and Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_predicted_air_travel_carbon_emissions_recipes_and_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_predicted_air_travel_carbon_emissions_recipes_and_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6603d913f9e10889d190bdcfb0f3bfe54193aeaf0e5ae869fcbcb04d9c3879f
description: The app created by using the Prediction of Air Travel Emissions template creates the Yearly Air Travel Emission Predictions recipe and the Monthly Air Travel Emission Predictions recipe.
products:
  - Net Zero
release: "264"
---
# Recipes and Datasets

The app created by using the Prediction of Air Travel Emissions template creates the Yearly Air Travel Emission Predictions recipe and the Monthly Air Travel Emission Predictions recipe.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Recipes and Datasets">
      <caption>Recipes and Datasets</caption>
      <colgroup>
        <col style="width:22.675736961451246%">
        <col style="width:36.054421768707485%">
        <col style="width:41.269841269841265%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18171e72">Recipe</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18171e75">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18171e78">Generated Datasets</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d18171e72 ">Yearly Air Travel Emission Predictions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18171e75 ">This recipe calculates the total distance traveled by air and segregates the
            distance by haul length. The total distance is then multiplied with the standard
            emissions factor for air travel to get predicted the yearly carbon emissions for each
            country and cost center. The recipe also generates the actual air travel emissions
            until the current date. This data is shown in the Yearly Prediction Insights section
            on the Predicted Air Travel Emissions dashboard.</td>

          <td data-label="Generated Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d18171e78 ">
            <ul>
              <li>Predicted Yearly Air Travel Emission Dataset</li>

              <li>Actual Yearly Air Travel Emission Dataset </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d18171e72 ">Monthly Air Travel Emission Predictions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18171e75 ">This recipe aggregates the scope 3 emissions for each employee country and cost
            center, and forecasts emissions for the next six months. The recipe also generates the
            actual air travel emissions for the past six months. This data is shown in the Monthly
            Air Travel Emissions section on the Predicted Air Travel Emissions dashboard.</td>

          <td data-label="Generated Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d18171e78 ">
            <ul>
              <li>Predicted Monthly Air Travel Emissions Dataset</li>

              <li>Actual Monthly Air Travel Emission Dataset</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

You can modify the recipe in these scenarios.

- Your schema has deviated from the Net Zero schema.
- A custom field of an existing entity has changed.
- The usage of feature data has changed from an existing entity to a custom entity.
- The data hasn’t loaded properly.
- The app has stopped working because of incorrect data values.

#### See Also

- [Manage Recipes](https://help.salesforce.com/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)
- [Run Data Sync and Recipes to Create and Refresh Datasets](https://help.salesforce.com/articleView?id=analytics.bi_integrate_run_schedule_jobs.htm&type=5&language=en_US)
- [Einstein Discovery Capacities and Requirements](https://help.salesforce.com/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US)