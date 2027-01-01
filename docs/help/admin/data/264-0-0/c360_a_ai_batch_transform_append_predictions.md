---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a61e3d0ae9a4c726f7125e9762ae4677d4954257ade81b4ab919c02c5ff9251e
title: Transform Data with Predictions and Prescriptions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_batch_transform_append_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_batch_transform_append_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b929b09488c35f8a8d3216a90ac7175cff336793f319d59227223e9e24ce833
description: Enrich a data model object (DMO) with outputs. Use a data transform to add predictive and prescriptive intelligence to your data. Run data transformations and save the outputs, such as prediction scores, on a DMO. Use each row of the output to create derived columns and run calculations. You can also build data visualizations using output data saved on the DMO in other Salesforce applications, such as in Tableau, CRM Analytics, and app templates.
products:
  - Data 360
release: "264"
---
# Transform Data with Predictions and Prescriptions

Enrich a data model object (DMO) with outputs. Use a data transform to add predictive and prescriptive intelligence to your data. Run data transformations and save the outputs, such as prediction scores, on a DMO. Use each row of the output to create derived columns and run calculations. You can also build data visualizations using output data saved on the DMO in other Salesforce applications, such as in Tableau, CRM Analytics, and app templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d203499e55">USER PERMISSIONS
              NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d203499e55 ">Allow users to manage models in AI Models</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203499e55 ">Enables you to create, update, and delete models in AI Models.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d203499e85">PERMISSION SETS </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d203499e85 ">Data Cloud Architect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203499e85 ">Admin-level access to all AI Models features, including the ability to create,
              update, delete, and activate models.</td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d203499e85 ">Data Cloud User</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203499e85 ">Restricted access to use a model, including getting predictions and
              improvements derived from a model.</td>

          </tr>
        </tbody>
      </table>

1. In Data Transforms, click **New**.
2. Select **Batch Data Transform**.
3. Click **Data Model Objects** and select the data space where you want to store the output.
4. Select the DMO that you want to add the input data to and the fields that you want to use.
    
    If you change the DMO during the transformation, your data will reset and you must start over.
5. To add a transform node, click **+** on the DMO.
6. To initiate the data transform node, click **AI Model**.
7. Select the AI model, and click **Next** to launch the model in the transform editor.
8. On the Map Fields tab, map your model schema fields with your input fields.
9. On the Modify Output tab, to include factors with the highest impact on each prediction, click **Top Predictors**. This setting appends a description and an impact column on your dataset.
    
    This tab appears only for Salesforce-created models.
10. Select up to three predictors.
11. Preview your data and check the columns in your output DMO.
12. To save your prediction outputs in the DMO, click **Apply**.

To visualize your data inputs, upload your DMO to other applications in Salesforce, such as CRM Analytics.

#### See Also

- [_Salesforce Help_: Batch Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_overview.htm&release=264.0.0&type=5 "To transform your data for further usage, such as identity resolution, segmentation, or calculated insights, or to derive insights in Salesforce reports, use a batch data transform. A batch transform is a repeatable series of operations that you can run when data updates. The first time you run a batch data transform, it pulls in data and defines it according to your steps. You can then run a transform manually or set it up to run at scheduled intervals.")
- [_Salesforce Help_: Create a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_create.htm&release=264.0.0&type=5 "Create a batch data transform with data lake objects or data model objects by using the in-app builder.")