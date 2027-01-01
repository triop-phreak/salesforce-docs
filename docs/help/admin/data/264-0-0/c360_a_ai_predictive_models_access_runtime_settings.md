---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4d36033e1758b7444f2c01e40df2a731af427d6e84a0f7f623e104752f0edce
title: Access Model Runtime Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_predictive_models_access_runtime_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_models_access_runtime_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c516724ed58619ab1b92c7db316c103e4c05e60eea54a4463237d5d9aa3bbf06
description: The new default runtime is the foundation for building all new predictive models in the AI Models tab in Data 360. This enhancement replaces the legacy runtime as the long-term platform for expanded predictive modeling capabilities.
products:
  - Data 360
release: "264"
---
# Access Model Runtime Settings

The new default runtime is the foundation for building all new predictive models in the AI Models tab in Data 360. This enhancement replaces the legacy runtime as the long-term platform for expanded predictive modeling capabilities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77443e59">USER PERMISSIONS
              NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d77443e59 ">Allow users to manage models in AI Models</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77443e59 ">Enables you to create, update, and delete models in AI Models.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77443e89">PERMISSION SETS </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d77443e89 ">Data Cloud Architect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77443e89 ">Admin-level access to all AI Models features, including the ability to create,
              update, delete, and activate models.</td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d77443e89 ">Data Cloud User</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77443e89 ">Restricted access to use a model, including getting predictions and
              improvements derived from a model.</td>

          </tr>
        </tbody>
      </table>

## Use the New Runtime

These predictive capabilities use the new runtime in the AI Models tab.

- Binary, multiclass, and regression predictive modeling
- Sentiment analysis
- Topic classification
- Holt-Winters forecasting
- Clustering (beta)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Because the new runtime supports all available capabilities, you don’t need to update your org settings.

1. From the left navigation pane, select a capability.
2. Follow the guided setup to configure and train your model.

## Use the Legacy Runtime

Only binary and regression models use both the new and legacy runtimes. To continue building a previously created model that used the legacy runtime, turn on the setting to create these model types. If you no longer want to create legacy models in your org, turn off this setting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If you clone an existing binary or regression model, the cloned model uses the new runtime. This change also applies to previously created multiclass models.

All new models use the new runtime. When creating a predictive model from scratch, you can also create a legacy binary or regression model.

1. From Setup, in the Quick Find box, enter Data Cloud Setup, and then select **Data Cloud (Data Setup**.
2. Select **Feature Manager**, and then find Legacy AI Model Creation.
3. Turn on the feature to create legacy models.
4. From the App Launcher, find and select **Data Cloud (Data 360)**.
5. On the AI Models tab, select **Predict** to add a predictive model with binary or regression capabilities. The model that you create and train uses the legacy runtime.
6. To create a copy of the model that uses the new runtime with the same model settings, clone the model.

## Use Dual Runtime

All new models use the new runtime. When creating a predictive model from scratch, you can also create a legacy binary or regression model.

1. On the AI Models tab, select **Predict** to add a predictive model.
2. To create a model that uses the earlier runtime, select your model and turn on the legacy binary or regression toggle. Turn off this setting to create the model using the new runtime.