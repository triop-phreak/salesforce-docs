---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 078c341a012dbd45f48d0a405390c83cffc6b024c9da2fc14f860b8a178b9106
title: Prior-Authorization Review SLA Breach Predictions Recipes and Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_analytics_health_sla_breach_likelihood_prior_authorization_review_recipes_and_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_sla_breach_likelihood_prior_authorization_review_recipes_and_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbc8374e09597e642f60a54d0202ef429ec007ec1cbe18e9fc050f8b683cd505
description: The app created using the Prior-Authorization Review SLA Breach Likelihood template creates two customizable recipes, Care Request Workflow Duration Datasets and SLA Breach Predictions. The recipes create example, prediction, and predicted score datasets.
products:
  - Health
release: "264"
---
# Prior-Authorization Review SLA Breach Predictions Recipes and Datasets

The app created using the Prior-Authorization Review SLA Breach Likelihood template creates two customizable recipes, Care Request Workflow Duration Datasets and SLA Breach Predictions. The recipes create example, prediction, and predicted score datasets.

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
              Revenue Intelligence for Health license and the CRM Analytics for Healthcare license</p>
          </td>

        </tr>
      </tbody>
    </table>

The app created using the Prior-Authorization Review SLA Breach Likelihood template creates these recipes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:22.675736961451246%">
        <col style="width:36.054421768707485%">
        <col style="width:41.269841269841265%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223520e69">Recipe</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223520e72">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223520e75">Output</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d223520e69 ">Care Request Workflow Duration Datasets</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223520e72 ">Evaluates cases, care requests, care request drugs, care request items, and care
            diagnoses to create an example dataset that Einstein learns from and a prediction dataset
            that Einstein provides predictions for.</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d223520e75 ">
            <ul>
              <li>Care Request Example dataset</li>

              <li>Care Request Workflow Duration Prediction dataset</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d223520e69 ">SLA Breach Predictions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223520e72 ">Evaluates the prediction dataset to get the SLA breach score for prior authorization
            requests. The recipe also identifies top three factors that possibly contribute to SLA
            breaches.</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d223520e75 ">Predicted dataset</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important If you schedule the Care Request Workflow Duration Datasets recipe to run at a specific time, schedule the SLA Breach Predictions recipe to run after the Care Request Workflow Duration Datasets recipe runs. Scheduling an event-based run for the SLA Breach Predictions recipe ensures that it consumes the latest dataset.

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