---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d53da28e9542e244434be937d765c374ed5941e94f9352882c6eaf15661cfa18
title: Email Survey Invitations to a Group of Participants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_send_email_to_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_send_email_to_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd7226b09d68f7e97e0a6bf64788aac98cabda2bea3f5464b367d05ae371db23
description: Target a large audience by sending survey invitations to a group of participants using an object list view. The invitation can include a single embedded survey question or a link to open the survey.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Email Survey Invitations to a Group of Participants

Target a large audience by sending survey invitations to a group of participants using an object list view. The invitation can include a single embedded survey question or a link to open the survey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15385e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15385e73 ">To send an email invitation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15385e73 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
                </li>

                <li>Send Email</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Survey Builder, click **Send**, and then click **Send Email**.
2. Select a question to embed, or select the survey link. You can embed like or dislike, Net Promoter Score (NPS), rating, or score questions. Then, click **Next**.
3. Select **Send to a List**.
4. Define the list.
    1. Select the object that contains a list view of survey participants, such as Account, Case, Contact, or Lead.
    2. Select a list view for the object.
        
        You can send survey invitations using a list view of up to 3,000 recipients.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note If you select a Contact list view, make sure that the list view has only active contacts. The survey invitation isn’t emailed even if one of the contacts is inactive.
    3. Select the field to use to identify the recipients. For example, to send the invitation to account owners, select `Account.Owner.Id`.
    4. Optionally, select a record to associate with the invitation. For example, to associate the parent account with the survey invitation, select `Account.Parent.Id`.
        
        Resolution of merge fields in surveys and conditions of data maps is based on the associated record.
5. Click **Next**.
6. By default, Salesforce sends the invitation from your user email address. If desired, change the From email to an organization-wide email address instead.
7. Customize the subject.
8. Customize the email body.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Don’t edit or delete the merge fields containing the survey question or the survey link. However, you can add other merge fields to personalize your email.
9. Click **Next**.
10. Configure the invitation link settings.
    
     
    | Setting | Description |
    | --- | --- |
    | Unique link | Each participant receives a unique invitation link. The participant’s name is associated with their response record. They can respond to the unique invitation only one time. |
    | Anonymize responses | Participants can take the survey without revealing their name or other identifying information. Participants can submit their response multiple times. |
    | Don’t require authentication | Participants can take the survey without logging in to Salesforce or an Experience Cloud site. |
    | Auto-Expires | Participants can’t take the survey after the specified date because the survey expires on that date. For more information, see [Set an Expiration Date for Your Survey Invitation](https://help.salesforce.com/s/articleView?id=xcloud.concept_surveys_expiration.htm&release=264.0.0&type=5 "Add, change, or remove an expiration date for an invitation at any point during its lifecycle."). |
11. Click **Send**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note If you enable the Don’t require authentication option for a Contact object’s list view, make sure that all contacts in that list have an email address.
    
    Salesforce sends the invitation using the Email global action.