---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23c564ec72736c1f8b6910f51f2d4dae8fa65c4353922c9d865afdfadcc7933b
title: Filter Your Training and Scoring Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_training_and_scoring_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_training_and_scoring_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b5050208214514302990287b7809c50f43f8aac06cd80294b9ea6ad1bc0296a
description: Focus your predictions on a specific subset of the object data by defining filter conditions. Get more useful predictions by excluding records irrelevant to your prediction. Ensure that you have sufficient records in your training and scoring datasets by counting the records. Filtering is optional. You can use the complete dataset for training and scoring.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Filter Your Training and Scoring Datasets

Focus your predictions on a specific subset of the object data by defining filter conditions. Get more useful predictions by excluding records irrelevant to your prediction. Ensure that you have sufficient records in your training and scoring datasets by counting the records. Filtering is optional. You can use the complete dataset for training and scoring.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2001e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2001e54 ">To set up a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2001e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Filter Your Training and Scoring Datasets, click **Set Up**.
4. Add conditions using the object’s fields to filter your training and scoring datasets.
    
    The same set of conditions is used to filter both the training and scoring datasets.
5. To determine the number of training and scoring records, click **Count Records**.
    
    If you have an insufficient number of records, edit your conditions, and recount the number of example and scoring records.
6. To continue defining the template configuration, click **Save & Continue**.
    
    You can also save your changes and return to the Scoring Framework Setup page. If you don’t want to filter training and scoring datasets, click **Clear Selections**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_example.png)

Example

A financial institution uses Scoring Framework to get predictions about customers in the US who are likely to purchase more assets. The financial institution’s Salesforce admin adds conditions to filter accounts with the billing country as US.