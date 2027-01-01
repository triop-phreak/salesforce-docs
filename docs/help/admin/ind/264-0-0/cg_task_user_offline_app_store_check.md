---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40e2c7ad56c32edec755e1ad138bcc57c11e5a7d39220ba4c846613cb903a2ca
title: Conduct a Store Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_offline_app_store_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_offline_app_store_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8f2ed40c7338a6008bcc3d581a7486ae69b7d41b9664a47e27bb6b2b6467cf9
description: Use questions in Store Check to gather meaningful information about the store or Point of Sale (POS).
products:
  - Consumer Goods
release: "264"
---
# Conduct a Store Check

Use questions in Store Check to gather meaningful information about the store or Point of Sale (POS).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4964e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4964e62 ">To create a POS record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4964e62 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

Here are a few things to consider while answering the questions in a Store Check.

- Answer all the required questions.
- Questions in the questionnaire can be of different answer (data) types, such as boolean, toggle (for picklist), date, decimal, or string.
- Questions are grouped by activities that are valid during the visit. Identify if the activity is related to a promotion by using the activity description. For example, Activity Description | Promotion Slogan | Validity of Promo.
- Admins can prepopulate historical answers by using the Presetting and Save Presetting settings in the job definition template for you to complete the store check efficiently and productively by reducing the number of clicks. You can review and edit the prepopulated responses only in case of deviations. See [Create a Job Definition Template](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_job_definition_template.htm&type=5&language=en_US).
- Questions for individual Point of Sale (POS) are rendered in their respective tabs after the Store tab.
- If some questions have follow-up questions or subquestions, find and answer them. Visual cues and indentation make these easy to spot.

To conduct a store check:

1. In the Consumer Goods offline mobile app, from the Store Cockpit, tap **Store Check** on the Your Activity for Today card.
2. Answer all the mandatory questions.
    
    When you answer a question, the question is automatically marked as done.
3. To add questions that aren't listed in Store Check, on the Store page, expand the context menu and tap **Add Questions**.
4. To provide more feedback on a question, take or upload pictures.
    1. To take pictures directly by using the device's camera, tap the camera icon for the question.
    2. Upload photos from the picture gallery of the device. Long press the camera icon and tap **Select Picture** from Gallery. When this option is selected, it leads to the device's gallery. Once the pictures are uploaded, the count of uploaded pictures is seen against the camera icon.
    3. To review the uploaded pictures that are added to the question, long press the camera icon and tap **Review Pictures**.
5. To save the preset answers for questions, tap **Done** for questions.
    
    The preset answers for questions are autopopulated based on the settings configured by the admin in the job definition template.
6. Tap **back** to go to Store Cockpit.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_example.png)

Example

Here are a few sample questions for a store check.

Square meters?

Number of checkouts?

Second placement possible?

Store condition?

#### See Also

- [Point of Sale (POS)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_point_of_sale.htm&language=en_US)