---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5fc80e9ec417510cb32a3413a2e415f7888769062cff9bd8da087ab735a13ef
title: CRM Analytics App Assets to Get Care Professional Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_care_professional_recommendations_app_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_care_professional_recommendations_app_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07fc08ea830b75b8c27d0eca6ed21c23f69a5db476b15150684422f4f0792d5f
description: The CRM Analytics app installed by the template configuration that you created to get recommended care professionals for visits contains preconfigured recipes that generate datasets, and a model.
products:
  - Health
release: "264"
---
# CRM Analytics App Assets to Get Care Professional Recommendations

The CRM Analytics app installed by the template configuration that you created to get recommended care professionals for visits contains preconfigured recipes that generate datasets, and a model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Recipes and Datasets

The CRM Analytics app installed based on the template configuration that you created contains these preconfigured recipes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67696e77">Recipe</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67696e80">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67696e83">Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e77 ">Get Feature Dataset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e80 ">
              <p>The recipe creates a dataset with input features. The recipe evaluates existing:</p>
              <ul>
                <li>Accounts</li>
                <li>Allergy intolerances</li>
                <li>Assigned resources</li>
                <li>Code set bundles</li>
                <li>Health conditions</li>
                <li>Operating hours</li>
                <li>Resource absences</li>
                <li>Service appointments</li>
                <li>Service appointment histories</li>
                <li>Service territories, and</li>
                <li>Time slots</li>
              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e83 ">Assigned Resource Feature Dataset</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e77 ">Get Example Dataset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e80 ">
              <p>The recipe creates a dataset that Einstein learns from. The recipe evaluates existing:</p>
              <ul>
                <li>Accounts</li>
                <li>Allergy intolerances</li>
                <li>Assigned resources</li>
                <li>Care service visits</li>
                <li>Clinical service requests</li>
                <li>Code set bundles</li>
                <li>Health conditions</li>
                <li>Operating hours</li>
                <li>Service appointments</li>
                <li>Service appointment histories</li>
                <li>Service resources, and the</li>
                <li>Assigned Resource Feature Dataset</li>
              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e83 ">Example Dataset</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e77 ">Get Prediction Dataset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e80 ">
              <p>The recipe creates a dataset that stores details of accounts with and without
                recommended care professionals. The recipe evaluates existing: </p>
              <ul>
                <li>Accounts</li>
                <li>Account service preferences</li>
                <li>Allergy intolerances</li>
                <li>Assigned resources,</li>
                <li>Associated locations</li>
                <li>Code set bundles</li>
                <li>Health conditions</li>
                <li>Locations</li>
                <li>Operating hours</li>
                <li>Resource absences</li>
                <li>Service appointments</li>
                <li>Service resources</li>
                <li>Service resource skills</li>
                <li>Service territories</li>
                <li>Service territory location</li>
                <li>Service territory members</li>
                <li>Skills, and the</li>
                <li>Assigned Resource Feature Dataset</li>
              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e83 ">
              <ul>
                <li>Accounts with Recommended Resources Dataset</li>

                <li>Accounts without Recommended Resources Dataset</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e77 ">Get Recommended Care Professionals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e80 ">The recipe generates recommendations about care professionals for visits by evaluating
              the account service preferences and the Accounts without Recommended Resources Dataset. It
              then writes details of the top three recommended care professionals to the relevant
              Recommended Care Professional records.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d67696e83 ">Recommended Care Professionals</td>

          </tr>
        </tbody>
      </table>

Modify the recipes for any of these circumstances.

- Your schema deviates from the Health Cloud schema.
- A custom field of an existing entity changes.
- The storage of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note

- The Get Feature Dataset and Get Example Dataset recipes run successfully only when at least 400 Service Appointment records are in Completed status.
- The Get Recommended Care Professionals recipe writes details of the top three recommended care professionals to the relevant Recommended Care Professional records only when Salesforce output connection is enabled and an output connector is added.

## Model

The CRM Analytics app installed based on the template configuration that you created contains the Recommend Care Professionals model. The Recommend Care Professionals node of the Get Recommended Care Professionals recipe uses this model to generate recommendations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The model is installed only when the required feature data and at least 400 Care Service Visit records are available.

#### See Also

- [Manage Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)
- [Build Models in Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_build.htm&type=5&language=en_US)