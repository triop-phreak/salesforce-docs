---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d04eec1cb87fe6059675cfa9aeebf8087b95d975863383484536b9d957f7d5d5
title: Enable Surveys and Configure Survey Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_enable_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_enable_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4142b8503888d8188952403a45103b5d6a9f2422b9270c1e18c48e20eeffdb3
description: Allow your users to create surveys and send them to participants by enabling the feature in Setup.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Enable Surveys and Configure Survey Settings

Allow your users to create surveys and send them to participants by enabling the feature in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19033e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19033e73 ">To enable Surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19033e73 "> System Administrator profile</td>

          </tr>
        </tbody>
      </table>

Watch this video to understand how to set up Feedback Management and give the necessary permissions to users.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/resources-global/_corporate/images/play_btn.png) Set Up Salesforce Feedback Management](https://salesforce.vidyard.com/watch/ABfM4iq6zd6x9Pkaa65xmp) .

Surveys are only supported in web browsers. Users can access surveys using Safari on iOS and Chrome on Android.

1. From Setup, in the Quick Find box, enter Survey, then select **Survey**, and then select **Survey Settings**.
2. Enable **Surveys**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note After you enable Surveys, the Surveys tab setting is Default Off. Update it to Default On.
    
    The Customer Satisfaction and Net Promoter Score sample surveys are added to your Salesforce org. These surveys help you understand how to create a survey for your org. To reuse these surveys for your org, you can create a copy.
3. To create surveys that are available to Experience Cloud site users and external unauthenticated users, select an Experience Cloud site.
4. To allow survey owners manage and export survey responses, enable **Survey Owners Can Manage Responses**.
5. To track surveys that are sent across customers' lifecycle, enable **Customer Lifecycle Maps**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Customer Lifecycle Maps is available only with the Feedback Management - Growth license.
6. To send surveys that aren't blocked by security apps, enable **Compatible Survey URLs** . This creates survey invitations without the .app extension.

Assign the required permission set to the System Administrator profile.