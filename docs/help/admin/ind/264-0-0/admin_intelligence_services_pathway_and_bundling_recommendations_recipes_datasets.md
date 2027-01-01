---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 542172ab2c93c0e72e370f546be479ba51bd3e42f3278dafe3677ece9c855847
title: Services Pathway and Bundling Recommendation Recipes and Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligence_services_pathway_and_bundling_recommendations_recipes_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligence_services_pathway_and_bundling_recommendations_recipes_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acfa8422a635422f5a4d8a664245b56a51b0ca8174185dccc05c21a0913650ff
description: "The app created using the Services Pathway and Bundling Recommendations template creates three recipes: Get Example Set, Get Prediction Set, and Get Recommended Services. The recipes create historical, example, prediction, and recommendation datasets."
products:
  - Health
release: "264"
---
# Services Pathway and Bundling Recommendation Recipes and Datasets

The app created using the Services Pathway and Bundling Recommendations template creates three recipes: Get Example Set, Get Prediction Set, and Get Recommended Services. The recipes create historical, example, prediction, and recommendation datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the
              Revenue Intelligence for Health license</p>
          </td>

        </tr>
      </tbody>
    </table>

The app created using the Services Pathway and Bundling Recommendations template creates these recipes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:22.675736961451246%">
        <col style="width:36.054421768707485%">
        <col style="width:41.269841269841265%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57662e69">Recipe</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57662e72">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57662e75">Output</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d57662e69 ">Get Example Set</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57662e72 ">Evaluates data from accounts, cases, care requests, care request drugs, care request
            extensions, care request items, care diagnoses, code sets, contacts, healthcare facilities,
            healthcare providers, and users to create historical datasets that Einstein analyzes and
            example datasets that Einstein learns from.</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d57662e75 ">
            <ul>
              <li>Care Request Drug Historical Dataset</li>

              <li>Care Request Item Historical Dataset</li>

              <li>Care Request Item Example Dataset 1</li>

              <li>Care Request Item Example Dataset 2</li>

              <li>Care Request Item Example Dataset</li>

              <li>Care Request Drug Example Dataset 1</li>

              <li>Care Request Drug Example Dataset 2</li>

              <li>Care Request Drug Example Dataset</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d57662e69 ">Get Prediction Set</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57662e72 ">Evaluates data from accounts, cases, care requests, care request drugs, care request
            extensions, care request items, care diagnoses, contacts, healthcare facilities, healthcare
            providers, and users to create prediction datasets for which Einstein provides
            recommendations.</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d57662e75 ">
            <ul>
              <li>Care Request Item Prediction Dataset</li>

              <li>Care Request Drug Prediction Dataset</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d57662e69 ">Get Recommended Services</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57662e72 ">Evaluates the prediction datasets to get the recommended list of services and drugs
            that are likely to be requested.</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d57662e75 ">
            <ul>
              <li>Recommended Services</li>

              <li>Recommended Drugs</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

You can modify the recipes in these scenarios:

- Your schema deviates from the Health Cloud schema.
- A custom field of an existing entity changes.
- The use of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.

#### See Also

- [Run Data Sync and Recipes to Create and Refresh Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_run_schedule_jobs.htm&type=5&language=en_US)
- [Schedule a Recipe to Run Automatically](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_schedule.htm&type=5&language=en_US)
- [Manage Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)