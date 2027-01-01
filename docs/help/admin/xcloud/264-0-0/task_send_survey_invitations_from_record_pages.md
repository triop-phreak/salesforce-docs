---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68d7507d52d4ad27b72dd6d9ac9047ac7196aba1f23d2723e9b8369c9908793b
title: Send Survey Invitations with the Send Survey Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_send_survey_invitations_from_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_send_survey_invitations_from_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aeb9c4006ed2ca6936236645f0de523523625ced482d7949b38cedc3edd53471
description: Send a pulse or relationship survey invitation by email from record pages to individuals related to the record by using the Send Survey action. Personalize the email by adding merge fields and embed either a survey question or a link to the survey in the email.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Send Survey Invitations with the Send Survey Action

Send a pulse or relationship survey invitation by email from record pages to individuals related to the record by using the Send Survey action. Personalize the email by adding merge fields and embed either a survey question or a link to the survey in the email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13872e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13872e73 ">To send survey invitations from record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13872e73 ">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note You can’t send survey invitation emails from records with queue members as the owners.

1. Open the record related to the participants.
2. Click **Send Survey**.
3. Select the survey that you want to send and click **Next**.
4. Optionally, select an additional related record.
    
    The related record and additional related record are associated with the survey invitation. The record that you’re sending the survey from is automatically populated as the related record. For example, if you send a survey to an individual from a related Account record:
    
    - The related account record is automatically populated as the related record.
    - You can select the contact record related to that individual as the additional related record.
5. Select a question or select the survey link to embed and click **Next**.
    
    You can embed like or dislike, Net Promoter Score (NPS), rating, or score questions.
6. By default, Salesforce sends the invitation from your user email address. If desired, change the From email to an organization-wide email address instead.
7. In the To field, enter the email addresses of the individuals. You can include up to 50 email addresses, separated by commas.
8. Customize the subject and email body, and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Don’t edit or delete the merge fields containing the survey question or the survey link. However, you can add other merge fields to personalize your email.
9. Configure the invitation link settings.
    
     
    | Setting | Description |
    | --- | --- |
    | Unique link | Each participant receives a unique invitation link. The participant’s name is associated with their response record. They can respond to the unique invitation only one time. |
    | Anonymize responses | Participants can take the survey without revealing their name or other identifying information. Participants can submit their response multiple times. |
    | Don’t require authentication | Participants can take the survey without logging in to Salesforce or an Experience Cloud site. |
    | Auto-Expires | Participants can’t take the survey after the specified date because the survey expires on that date. For more information, see [Set an Expiration Date for Your Survey Invitation](https://help.salesforce.com/s/articleView?id=xcloud.concept_surveys_expiration.htm&release=264.0.0&type=5 "Add, change, or remove an expiration date for an invitation at any point during its lifecycle."). |
10. Click **Send**

Salesforce sends the survey invitation using the Email global action.