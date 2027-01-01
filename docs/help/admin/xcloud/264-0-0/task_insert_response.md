---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5200a1370dc244d01ef7bed20df26e903f269c6a51a05b32720b55330b4d8e5
title: Insert Responses from Previous Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_insert_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_insert_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0404948c6cdaba8234763070f298da1c5292ba8100d7456bebe6253ec5434f2
description: Customize a survey question or thank you message by including the participant's response from a previous question.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Insert Responses from Previous Questions

Customize a survey question or thank you message by including the participant's response from a previous question.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4102e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4102e73 ">To insert a previous question’s response:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4102e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the rich text editor of a survey question or thank you page message, enter the question to which you want to add a previous question’s response.
2. Place the cursor where you want to insert the response, and click **Insert Content**.
3. Select **Response from a previous question**, and click **Next**.
4. In the Insert response window, select the question whose response you want to insert, and click **Insert**.
    
    The Survey Builder inserts the response as a merge field. When participants see the question, the inserted response appears.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example A survey has two pages, with one question on each page.

- First question: How would you rate our service?
- Second question: Tell us why you rated our service.

Place your cursor at the end of the second question to insert the first question. The second question now reads: Tell us why you rated our service {1.1 How would you rate our service?}. When a participant gives a rating of 5 and then views the second question, it looks like this: Tell us why you rated our service 5.

When inserting a response from a previous question, keep in mind these considerations.

- If you edit the merge field and remove a word or character, the merge field becomes invalid. Broken merge fields appear as text to the participants.
- If you use the rich text editor to style your question, make sure that the entire merge field is styled the same way.
- You can't insert Ranking question responses.
- You can't insert responses on the Welcome page.
- If you insert Like or Dislike question responses, participants view the response as either True or False.
- If your survey pages have branching logic, preview the survey to make sure that the responses are inserted as you expect.