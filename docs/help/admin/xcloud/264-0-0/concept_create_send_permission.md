---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4748f8d090549509b3723f9e2e192ed9d34b1308555328d3141a5775ac65006f
title: Permissions to Create and Send Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_create_send_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fd0d0ea9a27ef577aaacddc95629295175124f682fc1c82a632feb3fe73b8a3
description: Give your users the user and object permissions they need to create and send surveys.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Permissions to Create and Send Surveys

Give your users the user and object permissions they need to create and send surveys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16530e71">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16530e71 ">To give users permissions to create and send surveys:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16530e71 "> System Administrator profile</td>

        </tr>
      </tbody>
    </table>

Several profiles included with Salesforce Feedback Management enable these permissions by default. If you're using a custom profile, however, you need to manually set the user and object permissions.

 
| User Permission | Object Access |
| --- | --- |
| View Setup and Configuration | Surveys, Survey Invitations, Survey Responses, and Survey Subjects: Read, Create, Edit, and Delete access |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note If you’re using a custom profile that doesn’t have the View Setup and Configuration permission, the Salesforce Advanced Features Starter permission, or the Salesforce Surveys Advanced Features permission, but includes Read, Create, Edit, and Delete access to Surveys, Survey Invitations, Survey Responses, and Survey Subjects, you can still create and save new surveys. However, you can’t activate new surveys. If you're using a custom profile that has either the Salesforce Advanced Features Starter or Salesforce Surveys Advanced Features permission, you need the View Setup and Configuration permission to create and save new surveys.