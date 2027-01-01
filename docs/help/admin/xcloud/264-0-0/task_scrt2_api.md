---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dac50c8eb352586d8b5e982f29ff996a68e1f8d64a005d0487bdd0ea0ddb66e
title: Use APIs to Get Responses from Unauthenticated Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_scrt2_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_scrt2_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e62665ba2a54b3b5ee0f6cffce77de98eea9d5f46c3cde443a0f97a16f9fdfff
description: Use the SFM unAuth Response APIs to share basic survey invitations so that recipients outside your org can respond to the surveys without using their authentication credentials.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Use APIs to Get Responses from Unauthenticated Guest Users

Use the SFM unAuth Response APIs to share basic survey invitations so that recipients outside your org can respond to the surveys without using their authentication credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13081e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13081e73 ">To create a basic survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13081e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

The unAuth Response APIs support only basic surveys. Before you use the unAuth Response APIs to share survey invitations, ensure that the survey and the merge fields used in the survey are shared with the guest user profile.

1. From Setup, in the Quick Find box, enter Survey, and then select **Survey Settings**.
2. Turn on Unauthenticated Survey Participation.
    
    ![The Survey settings page with Unauthenticated Survey Participation enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/survey_scrt2_apis.png)
    
    For information about using the unAuth Response APIs to share survey invitations, see [Surveys for Unauthenticated Participants.](https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/salesforce_surveys_for_unauthenticated_participants.htm)