---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13621ad8914ae7bb15ed72ef7dab13438acfc1a8fb534928d54a6ec0cb62e9db
title: Filter Your Training and Scoring Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/filter_training_and_scoring_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.filter_training_and_scoring_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d552e67bc28e2f5850dcb001786b8325093d573e79e60e3f2b75f42c2812c32
description: Focus your predictions on a specific subset of the object data by defining filter conditions. Get more useful predictions by excluding the records that are irrelevant to your prediction. Make sure that you have sufficient records in your training and scoring datasets by counting the records. Filtering is optional. You can use the complete dataset for training and scoring.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Filter Your Training and Scoring Datasets

Focus your predictions on a specific subset of the object data by defining filter conditions. Get more useful predictions by excluding the records that are irrelevant to your prediction. Make sure that you have sufficient records in your training and scoring datasets by counting the records. Filtering is optional. You can use the complete dataset for training and scoring.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6311e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6311e54 ">To set up a Data Cloud template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6311e54 ">AI Accelerator User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Filter Your Training and Scoring Datasets, click **Set Up**.
4. Add conditions by using the object’s fields to filter your training and scoring datasets.
    
    You can choose to apply separate filter conditions for training and scoring, or use a single filter for both. Use the toggle to select your option.
5. To determine the number of training and scoring records, click **Count Records**.
    
    If you have an insufficient number of records, edit your conditions, and recount the number of examples and scoring records.
6. To continue to define the template configuration, click **Save & Continue**.
    
    To return to the Scoring Framework Setup page, save your changes. If you don’t want to filter training and scoring datasets, click **Clear Selections**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_example.png)

Example

A financial institution uses Scoring Framework to get predictions about customers in the US who are likely to purchase more assets. The financial institution’s Salesforce admin adds conditions to filter accounts with the billing country as US.