---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 025a613c1df0f7bbeaeef8047018d0f092c3e81296f8fa01b3fdbc92003285ca
title: Answer Surveys While Executing Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_answer_visit_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_answer_visit_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 487fae010034454703794f720f14c61ad034d89bd3c2348e8a29e7ec41f04978
description: Answer the surveys shown in a visit while executing the visit. You can answer the survey only in the data type that's defined in the job definition template. You can add new products to the survey list. Additionally, you can use the filter option to quickly search a product for which you need to record a survey answer.
products:
  - Consumer Goods
release: "264"
---
# Answer Surveys While Executing Visits

Answer the surveys shown in a visit while executing the visit. You can answer the survey only in the data type that's defined in the job definition template. You can add new products to the survey list. Additionally, you can use the filter option to quickly search a product for which you need to record a survey answer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29203e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29203e63 ">To answer surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29203e63 ">
              <p>CGCloud Supervisor</p>
              <p>OR </p>
              <p>CGCloud Retail Supervisor User AND CGCloud Retail User
              </p>
              <p>OR</p>
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

If you’ve access to visits, you can review answered surveys for a completed visit even if the surveys aren’t valid on the current date. For example, if a survey isn’t currently valid for a visit but was valid when the visit was completed, then the system shows the surveys for the completed answers. Similarly, if a product assortment isn’t currently valid for a visit, but was valid when the visit was completed, then the system shows the surveyed products. But if a product is deleted from the database, the product isn’t shown even if it’s added to the visit survey.

1. In the Consumer Goods offline mobile app, from the store cockpit, tap **Capture Surveys**.
2. In the Products section, select a product record. You can scan a product’s barcode to quickly get a product’s detail. Use the Scan Product option to use an external scanner.
    
    The surveys for the product are shown in the Questions section.
3. Enter an answer.
4. To save the preset answer, tap **Done**.
    
    The preset answers are auto-populated.
5. Tap the back button to go to the store cockpit.