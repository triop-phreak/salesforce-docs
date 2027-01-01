---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09edb05f2a143daf4b3c90e33b44d3ed4c1e6e5fd89b1ea7e4da1bb8eb03f854
title: Create Conditional Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_conditional_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_conditional_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1065cc81ab384dbc5fa7f5c1e0aae60dd514df869383e6d152cd5d18508e854b
description: Create dynamic questions to save time and avoid confusion. A child question is shown only if the condition for a parent condition is fulfilled. For example, for the parent question, Number of POS in the store? if the field rep selects 1 as the answer, the child question that appears is, Is the POS working fine?
products:
  - Consumer Goods
release: "264"
---
# Create Conditional Questions

Create dynamic questions to save time and avoid confusion. A child question is shown only if the condition for a parent condition is fulfilled. For example, for the parent question, Number of POS in the store? if the field rep selects 1 as the answer, the child question that appears is, Is the POS working fine?

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29649e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29649e63 ">To create conditional questions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29649e63 ">
              <p>CGCloud Supervisor </p>
              <p>OR </p>
              <p>CGCloud Retail Supervisor User AND CGCloud Retail
                User</p>
              <p>OR</p>
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

Here are a few things to keep in mind when you create conditional questions:

- You can’t mark a question record that contains a condition question as Save Presetting.
- If the selected job definition template is removed, then the precondition, the operator, and the answer are also removed.
- If the precondition is removed after defining the condition, then the answers and the operators are removed.
- If a condition is defined, then you can select an operator value. Otherwise, specify the operator value as None.
- If the sort number of a question is changed, then the condition is updated based on the new sort number.

1. From the App Launcher, find and select **Activities**.
2. Select an activity.
3. In the Questions related list, edit the question that you want to be the child question.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note Ensure that the sorting value of the child question is greater than the sorting value of the parent question.
4. In the Condition Settings section, select a parent question, an operator, and the answers that field reps can choose to meet the condition.
    
    During a visit, the parent question is shown in the questions list. If the answer entered by a rep matches the defined condition, then the child question is shown. The answers of the selected question are defined in the Data Type Options of the job definition template.
5. Save your changes.