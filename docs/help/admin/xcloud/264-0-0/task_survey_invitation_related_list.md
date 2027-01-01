---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c47cb42391d16339b580d4a16f65aba46d5d5862e3878f78d49e6402ea6b268f
title: Add the Survey Invitations Related List to Standard Object Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_survey_invitation_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_survey_invitation_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 299b130764d50f44a112755092ceb5a3a1865d1c19a250976e1ac274e6ef7292
description: Use the Survey Invitations related list to view the surveys a contact, person account, lead, or user is invited to take. The related list populates invitations related to a participant.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Add the Survey Invitations Related List to Standard Object Record Pages

Use the Survey Invitations related list to view the surveys a contact, person account, lead, or user is invited to take. The related list populates invitations related to a participant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24826e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24826e73 ">To view survey invitations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24826e73 "> System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Object Manager, select the object to which you want to add the related list.
2. Click **Page Layouts** and select the page layout that you want to add the related list to.
3. In the Layout panel, click **Related Lists**.
4. Drag the **Survey Invitations** related list onto the page layout.
5. Click ![Related List Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/related_list_properties.png) for the Survey Invitations related list.
6. In the Related List Properties dialog box, select the fields to display in the related list and the order in which the fields appear.
7. Click **OK**, and save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example If you use the Get Survey Invitation quick action to generate an invitation for a lead, the invitation is related to the lead record. The Survey Invitations related list on the lead record lists this invitation.