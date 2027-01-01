---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a21415d8a4fef0d16ad32da39fb0818281e5a827a8aa0e78d7a9e7e564bc4d26
title: Select a Data Model Object for Training and Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_data_model_object_for_training_and_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_data_model_object_for_training_and_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29bc70d81b8f02a5e4a8de11020367a21947d617c70737c551b96db11a4fe861
description: Select the data model object with data to train your model and get predictions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Select a Data Model Object for Training and Scoring

Select the data model object with data to train your model and get predictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5422e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5422e54 ">To set up a Data Cloud template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5422e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Select an Object for Training and Scoring, click **Set Up**.
4. Select the object that contains the data to train your model and get predictions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)
    
    Note If you select the Account object, fields of all account record types are also included.
5. To continue to define the template configuration, click **Save & Continue**.
    
    To return to the Scoring Framework Setup page, save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_example.png)

Example An insurance company uses Scoring Framework to get predictions about the customers who aren’t likely to renew their insurance policy. In Salesforce, customer details are stored in Account records. The insurance company’s financial analysts make sure that Account records have the necessary details of the previous customers who didn’t renew their insurance policies. They also make sure that the Account records have the required details of existing customers. Then, the insurance company’s Salesforce admin selects Account as the object for training and scoring.