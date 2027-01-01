---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4423529e0960dc1cd3a547b1497df39337ce248d00d281dcdc3190af17eec15
title: Set Actionable Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_set_actionable_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_set_actionable_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54c3b8fff63a896d59742cd4f887abb7624192266198b91ac6ecff72cdb0d749
description: In Model Builder, actionable variables are fields that can you can change to influence a model's predicted outcome. Setting actionable variables enables the model to provide prescriptions (suggested actions that a user can take to improve an outcome).
products:
  - Data 360
release: "264"
---
# Set Actionable Variables

In Model Builder, actionable variables are fields that can you can change to influence a model's predicted outcome. Setting actionable variables enables the model to provide prescriptions (suggested actions that a user can take to improve an outcome).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103042e59">USER PERMISSIONS
              NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d103042e59 ">Allow users to manage models in AI Models</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103042e59 ">Enables you to create, update, and delete models in AI Models.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103042e89">PERMISSION SETS </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d103042e89 ">Data Cloud Architect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103042e89 ">Admin-level access to all AI Models features, including the ability to create,
              update, delete, and activate models.</td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d103042e89 ">Data Cloud User</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103042e89 ">Restricted access to use a model, including getting predictions and
              improvements derived from a model.</td>

          </tr>
        </tbody>
      </table>

1. In AI Models (formerly Einstein Studio), go to the Predictive Models tab.
2. Click your model.
    
    To get predictions and prescriptions, make sure that the model is activated.
    
    ![Model Builder Predictive tab list view displaying a list of models.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_predictive_models_list_view.png)
3. From the model, click the Integrations tab to set variables for prescriptions.
    
    ![Integrations tab of a predictive model where you set actionable variables in Model Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_predictive_model_integrations.png)
4. Click the **+** icon to search for and select the fields you want to set as actionable variables.
    
    ![Integrations tab of a predictive model displaying the option to set actionable variables.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_predictive_model_set_actionable_variables.png)
5. Select variables that are likely to influence the predicted outcome. Model Builder suggests prescriptions based on the variables you set here.
    
    Set at least one actionable variable to get prescriptions from the model.
    
    ![Set variables modal displaying actionable variables that can be set for this predictive model.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_predictive_model_select_actionable_variables.png)
6. Click **Apply**.