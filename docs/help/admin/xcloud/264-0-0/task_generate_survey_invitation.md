---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f829e8d3c8fe7fbe5090641071b268ec4ca916a266ea8ce30b410cda648f4826
title: Generate Survey Invitations for Contacts, Person Accounts, and Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_generate_survey_invitation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_generate_survey_invitation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52c20e820262fb08d393cbc33f07d9bf2c6255ef4e026ce05e8e1105e9e89e7e
description: Create survey invitations for contacts, person accounts, and leads from their records.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Generate Survey Invitations for Contacts, Person Accounts, and Leads

Create survey invitations for contacts, person accounts, and leads from their records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10551e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10551e73 ">To generate survey invitations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10551e73 ">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10551e73 ">To associate a record with a survey invitation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10551e73 ">Read, Create, Edit, and Delete permissions on the Survey Subject object</td>

          </tr>
        </tbody>
      </table>

Make sure to select an Experience Cloud site in Survey Settings before generating a survey invitation link.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note You can’t send survey invitation emails from a contact, person account, or lead records with queue members as the owners.

1. Open the contact, person account, or lead record for the participant.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note If you open a contact record, make sure that it’s associated with an active user. The survey invitation isn’t emailed even if the associated user is inactive.
2. Click the **Get Survey Invitation** quick action.
3. Select the survey and the related record.
    
    The survey invitation is associated with the related record. Say, for example, that you're creating an invitation for a survey that's related to a support case. For related record, select **Case** and then search for and select the participant's case record.
4. Configure the invitation settings.
    
     
    | Setting | Description |
    | --- | --- |
    | Don’t require authentication | Participants can take the survey without logging in to Salesforce or an Experience Cloud site. |
    | Auto-Expires | Participants can’t take the survey after the specified date because the survey expires on that date. For more information, see [Set an Expiration Date for Your Survey Invitation](https://help.salesforce.com/s/articleView?id=xcloud.concept_surveys_expiration.htm&release=264.0.0&type=5 "Add, change, or remove an expiration date for an invitation at any point during its lifecycle."). |
5. To populate the invitation link, click **Generate Invitation**.
6. Copy the survey invitation link and then click **Done**.
    
    The quick action creates a Survey Subject record. Survey Subject records aren’t available in Lightning Experience.

To send the survey invitation link to the contact, person account, or lead from one of those record pages, go to the Email composer on the Activity tab of the record. Or send the survey invitation link using any other channel.

Public invitations without an Experience Cloud site are accessible only to users within your company. To respond to these surveys, users need read access to both the survey and survey invitation records, and create access to the Survey Response object.