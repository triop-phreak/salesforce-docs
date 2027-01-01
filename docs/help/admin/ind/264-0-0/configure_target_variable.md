---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 312ea74c695ad51bd10e230642f42e94cdb84e9e49fc3acdf881f58cf1dad663
title: Define the Target for the Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_target_variable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_target_variable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a98b879e9d05f9db06353092ccedf962f300aaa764652bd5977db637b76bd13
description: Define the variable to use as your model’s primary focus for analysis and predictions. The scoring model uncovers relationships between the input features and your target variable, and provides insights about maximizing or minimizing your target variable.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define the Target for the Prediction

Define the variable to use as your model’s primary focus for analysis and predictions. The scoring model uncovers relationships between the input features and your target variable, and provides insights about maximizing or minimizing your target variable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5837e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5837e54 ">To set up a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5837e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Define Target Variable, click **Set Up**,
4. Choose whether you want to select a predefined target variable or define a custom target variable.
5. If you’re using a predefined target, select a target variable.
6. If you’re defining a custom target variable, add conditions and click **Count Records** to determine the number of example records for yes and no outcomes.
    
    If you have an insufficient number of records, edit your conditions, and recount the example records. A minimum of 100 example records are required for both a yes outcome and for a no outcome.
7. To continue defining the template configuration, click **Save & Continue**.
    
    You can also save your changes and return to the Scoring Framework Setup page.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_example.png)

Example

A media company uses Scoring Framework to get predictions about the likelihood of prospects converting into subscribers. The media company’s Salesforce admin defines a custom target variable that defines prospects’ conversion into subscribers. The admin adds conditions to define that all the opportunities that have related accounts can be considered as a conversion.