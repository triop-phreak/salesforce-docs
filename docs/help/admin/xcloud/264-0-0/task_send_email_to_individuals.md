---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f88a86ce893be367da49ba390c8d07872bcdac0ba3efa53dd147f28bacc81b3
title: Email Survey Invitations to Individuals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_send_email_to_individuals.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_send_email_to_individuals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d48f8bd25326cb603f44f6a38a64778bb4cc8dc5f05958b42e703ac47a64e75f
description: For surveys with fewer participants, email the survey invitation by manually adding each address. You can email individual survey invitations to leads, contacts, or users in your Salesforce org. The invitation can include a single embedded survey question or a link to open the survey.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Email Survey Invitations to Individuals

For surveys with fewer participants, email the survey invitation by manually adding each address. You can email individual survey invitations to leads, contacts, or users in your Salesforce org. The invitation can include a single embedded survey question or a link to open the survey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4600e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4600e73 ">To send an email invitation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4600e73 ">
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
3. Select **Send to Individuals** and click **Next**.
4. By default, Salesforce sends the invitation from your user email address. If desired, change the From email to an organization-wide email address instead.
5. In the To field, enter the email addresses of the participants. You can include up to 50 email addresses, separated by commas.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note If you select a contact, make sure that it’s associated with an active user. The survey invitation isn’t emailed even if the associated user is inactive.
6. Customize the subject.
7. Customize the email body.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Don’t edit or delete the merge fields containing the survey question or the survey link. However, you can add other merge fields to personalize your email.
8. Click **Next**.
9. Configure the invitation link settings.
    
     
    | Setting | Description |
    | --- | --- |
    | Unique link | Each participant receives a unique invitation link. The participant’s name is associated with their response record. They can respond to the unique invitation only one time. |
    | Anonymize responses | Participants can take the survey without revealing their name or other identifying information. Participants can submit their response multiple times. |
    | Don’t require authentication | Participants can take the survey without logging in to Salesforce or an Experience Cloud site. |
    | Auto-Expires | Participants can’t take the survey after the specified date because the survey expires on that date. For more information, see [Set an Expiration Date for Your Survey Invitation](https://help.salesforce.com/s/articleView?id=xcloud.concept_surveys_expiration.htm&release=264.0.0&type=5 "Add, change, or remove an expiration date for an invitation at any point during its lifecycle."). |
10. Click **Send**.
    
    Salesforce sends the survey invitation using the Email global action.