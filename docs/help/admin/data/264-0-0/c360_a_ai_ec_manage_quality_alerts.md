---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57bc2a68cda8116e2eb0cb055d28c82de38330c08b44add5b136cdb516f675b6
title: Manage Quality Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_manage_quality_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_manage_quality_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7433946bb5151e2be0a52bb8383c0d82d5a90efb8a4f552b3ac36ee7bf94bbeb
description: Model Builder displays quality alerts when it detects issues in your model's training data, quality metrics, or during cross-validation. The alerts can surface in the model setup, details, and inspector.
products:
  - Data 360
release: "264"
---
# Manage Quality Alerts

Model Builder displays quality alerts when it detects issues in your model's training data, quality metrics, or during cross-validation. The alerts can surface in the model setup, details, and inspector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d258031e59">USER PERMISSIONS NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d258031e59 ">Allow users to manage models in AI Models</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d258031e59 ">Enables you to create, update, and delete models in AI Models</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d258031e90">PERMISSION SETS </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d258031e90 ">Data Cloud Architect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d258031e90 ">Admin-level access to all AI Models features, including the ability to create, update,
              delete, and activate models.</td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d258031e90 ">Data Cloud User</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d258031e90 ">Restricted access to use a model, including getting predictions and improvements
              derived from a model.</td>

          </tr>
        </tbody>
      </table>

## Alerts in the Model Setup

You can manage alerts when setting up a model's variables. We also recommend that you address any alerts when reviewing your settings, before you save and train the model. To manage alerts when setting up variables, follow these steps.

![Address alerts in the model setup, when preparing variables or reviewing your settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_manage_model_alerts_setup.png)

1. Click a model to access its setup.
2. Click **Prepare Variables** to view any variable alerts.
3. To learn about issues impacting your model, go to the right side of the page, and choose an action. For example, you can resolve a multicollinearity alert by excluding a specific variable before model training.

## Alerts in the Model Details

After model training, alerts can surface in the model details. Here, you can get an overview of an alert, its impact on training data, and the model metrics. To manage alerts in the model details overview, follow these steps.

![Address alerts in the model details "Overview" tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_manage_model_alerts_details.png)

1. Click a model to view its details.
2. In the "Overview" tab, review what alerts are impacting your model.
3. To learn about the issues impacting the model, click **Review**. This opens the model details, where you can address the alert.

## Alerts in the Model Inspector

After model training, alerts can also surface in the model inspector, where you can learn about the model's training quality and related metrics. To manage alerts in the model inspector, follow these steps.

![Address alerts in the model inspector.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_manage_model_alerts_inspector.png)

1. Click the model to view its settings. Here, you can review the model alert details such as the alert type, county, and more.
2. To learn about issues impacting the model, look at the section below the alert.
3. (Optional) To review the alert later, click **Mute**. You can unmute when you're ready to review and address your alerts.
4. To learn about the issues impacting the model, click **Review Alerts**. This opens the model setup, where you can take further action.