---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a29e78a05cc7ee6c1c3c5ce42f67c0920445104706510c90c7421cc8d68a5633
title: Create a CRM Analytics Template Configuration to Get Care Professional Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_care_professional_recommendations_scoring_framework_template_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_care_professional_recommendations_scoring_framework_template_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c79c075a38c89fb10ca7e4ed7fd8a272995e8a3c3c8d194aff891baf25a86174
description: Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates recommendations about the top three recommended care professionals for patients.
products:
  - Health
release: "264"
---
# Create a CRM Analytics Template Configuration to Get Care Professional Recommendations

Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates recommendations about the top three recommended care professionals for patients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114051e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114051e69 ">To create a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114051e69 ">Scoring Framework Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114051e69 ">To install a CRM Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114051e69 ">Manage CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

Before you create a CRM Analytics template configuration ensure that the Analytics Integration User has read and write access and run data sync for the Recommend Care Professional object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To get these recommendations, you don’t need to select an object for training and scoring, the prediction duration and historical datasets, and input features that are in a CRM Analytics dataset. As a result, the Select an Object for Training and Scoring, Select Prediction Duration & CRM Analytics Datasets, and the Do You Want to Include a CRM Analytics Dataset with Additional Features? steps don’t appear when you select Effectiveness Score for Recommended Care Professionals as the template configuration type. The Filter Your Training and Scoring Datasets, and Configure Write Back of Predictions steps also don’t appear for this template configuration type.

1. In Scoring Framework, create a CRM Analytics template configuration that uses Effectiveness Score for Recommended Care Professionals (Health Cloud) as the template configuration type.
2. Select **Care Professional Customer Satisfaction** as the predefined target variable.
3. Select input features from a predefined set of fields.
4. To show prediction scores, suggestions and insights about prediction scores, and Next Best Action recommendations, create an AI Accelerator use case.
5. Show predictions on Account Service Preference record pages. See [Get Predictions on Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_einstein_predictions_lightning.htm&type=5&language=en_US).

#### See Also

- [Create and Set Up a CRM Analytics Template Configuration for Predictions](https://help.salesforce.com/s/articleView?id=ind.create_and_set_up_template_configurations.htm&type=5&language=en_US)
- [Input Features to Get Care Professional Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_care_professional_recommendations_input_features.htm&release=264.0.0&type=5 "Select input features from a set of calculated values. In Health Cloud, a service resource is a care professional.")
- [Run Data Sync Manually](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_run_replication.htm&type=5&language=en_US)