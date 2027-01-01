---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa28231f5aaf2ac789d4e78976e6c17cf54818e542ce36e857576be6b4d22359
title: Define the Target for the Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_target_variable_for_data_cloud_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_target_variable_for_data_cloud_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16cf69df65805018329a71ada75868ccaeefabb4300fd5e124b98c9a2e3b246c
description: Define the variable that you want to use as your model’s primary focus for analysis and predictions. Select conditions based on the fields from the object or the data model object with additional features. The scoring model uncovers relationships between the input features and your target variable, and provides insights into maximizing or minimizing your target variable.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define the Target for the Prediction

Define the variable that you want to use as your model’s primary focus for analysis and predictions. Select conditions based on the fields from the object or the data model object with additional features. The scoring model uncovers relationships between the input features and your target variable, and provides insights into maximizing or minimizing your target variable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3110e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3110e54 ">To set up a Data Cloud template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3110e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Define Target Variable, click **Set Up**,
4. Choose whether you want to select a predefined target variable or define a custom target variable.
    
    - If you’re using a predefined target, select the target variable.
    - If you’re defining a custom target variable, add conditions and click **Count Records** to determine the number of example records for yes and no outcomes.
    
    If you have an insufficient number of records, edit your conditions, and recount the example records. A minimum of 100 example records are required both for a yes outcome and for a no outcome.
5. To continue to define the template configuration, click **Save & Continue**.
    
    To return to the Scoring Framework Setup page, save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_example.png)

Example

A media company uses Scoring Framework to get predictions about the likelihood of prospects converting into subscribers. The media company’s Salesforce admin defines a custom target variable that defines prospects’ conversion into subscribers. The admin adds conditions to define that all the opportunities that have related accounts can be considered as a conversion.