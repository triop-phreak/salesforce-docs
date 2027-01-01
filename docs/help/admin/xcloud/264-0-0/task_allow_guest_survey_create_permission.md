---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 330592c504320e442919f92e9a63e8f863cf2dccf98e41b34cb29257694f05d7
title: Assign Permissions to Guest Users to Respond to Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_allow_guest_survey_create_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_allow_guest_survey_create_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2364e5a964410090eaae529bbf79a26afd0a2b1c726b87397e2dfb8b50323f4d
description: Give guest users on Aura or Visualforce sites in Experience Cloud the object permissions they need to respond to unauthorized surveys sent to contacts and leads.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Assign Permissions to Guest Users to Respond to Surveys

Give guest users on Aura or Visualforce sites in Experience Cloud the object permissions they need to respond to unauthorized surveys sent to contacts and leads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2619e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2619e73 ">To give guest users permissions to respond to surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2619e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note Surveys are unsupported for LWR sites in Experience Cloud.

1. From Setup, enter Survey in the Quick Find box, then select **Survey Settings**.
2. Make note of the Experience Cloud site that's selected as the default site to create public survey invitations.
3. Enter Sites in the Quick Find box, then select **All Sites**.
4. Open Experience Builder for the default site.
5. In Experience Builder, click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/communities_settings.png), and select **General**.
6. Click the profile name under Guest User Profile.
7. Click Object Settings and give the guest user profile these permissions.
    
     
    | Object | Permissions |
    | --- | --- |
    | Surveys | Read |
    | Survey Invitations | Read |
    | Survey Responses | Read AND Create |
8. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note To enable guest users to respond to unauthorized surveys, select **Don’t require authentication** in invitation link settings.