---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e8fa0f58a8d87d018c64da10a1e7c1f0a5278fdfeb598ba937661b66036b416
title: Delete Email and Events Captured by Einstein Activity Capture and Salesforce Inbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aac_data_policy_delete_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aac_data_policy_delete_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a9ff564d2149b1e6cb5152f20fb1dde9908a3eabc1b47a29de7cc33470d2f1f
description: You can delete customers’ personal email and event data from the Activity Platform Hyperforce infrastructure, not from the Salesforce platform. Engagement data is deleted when the associated email is deleted. If Sync Email as Salesforce Activity is enabled, emails and events are stored directly in Salesforce. This deletion policy doesn't apply to those activities.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Delete Email and Events Captured by Einstein Activity Capture and Salesforce Inbox

You can delete customers’ personal email and event data from the Activity Platform Hyperforce infrastructure, not from the Salesforce platform. Engagement data is deleted when the associated email is deleted. If Sync Email as Salesforce Activity is enabled, emails and events are stored directly in Salesforce. This deletion policy doesn't apply to those activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard, which is available in Sales Cloud in <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Enterprise</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Inbox in Sales Cloud, which is included in <strong>Starter</strong>, <strong>Performance</strong> and <strong>Unlimited</strong> Editions and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Inbox is also available for an extra cost in Service Cloud and Lightning Platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement in Sales Cloud, which is included in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service Cloud and Lightning Platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27788e106">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27788e106 ">To delete email and events:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27788e106 ">Customize Application OR Modify All Data</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_important.png)

Important The steps described here don't remove event records or data from your email services. Delete data from those locations manually.

1. From Setup, enter Data Policies in the Quick Find box, then select **Delete Email and Events** under Data Policies.
2. To delete activity by email address:
    1. On the By Email Address tab, add the email addresses of the people whose activity you want to delete.
    2. Choose whether to delete all past email and events or all one-to-one email messages and events that include the selected email addresses.
    3. Click **Delete**, and confirm your selection.
3. To delete activity by user:
    1. On the By User tab, add the email addresses or usernames of the people whose activity you want to delete.
    2. Click **Delete**, and confirm your selection.
4. We process the request after 7 days, and it can take up to a month to complete the request. Check the status of activity deletion on the Delete Email and Events page.
    
    - For Sales Cloud Einstein users, some delete jobs show a Completed status before all data is deleted. If you need details about what’s been deleted, contact Salesforce Customer Support.
    - If an email address or user with deleted activity doesn’t appear in the deleted list, the data might already be removed, or Einstein Activity Capture doesn’t log the user’s activities.
    - Scheduled emails are sent if the send date is within 60 days from the request to delete the user’s activity.
    - Regardless of the data retention period, non-identified data from activities is kept for up to two years and used with machine learning models and third-party data enrichment.