---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c527bfc9f8f623c8d7686c24513928f776a50a88768a899913358d58564f2a00
title: How Activity Sharing for Einstein Activity Capture Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_set_default_activity_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_set_default_activity_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98dc717c4652b3185d61985a23ad1b3e6834fcaf550a42430f32806283fb4410
description: Use activity sharing rules to manage how users see and share captured event data. If Sync Email as Salesforce Activity is turned on, activity sharing rules also control the visibility of captured email data. If captured email isn’t synced as activity data, use Einstein Activity Capture settings to manage data sharing.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Activity Sharing for Einstein Activity Capture Works

Use activity sharing rules to manage how users see and share captured event data. If Sync Email as Salesforce Activity is turned on, activity sharing rules also control the visibility of captured email data. If captured email isn’t synced as activity data, use Einstein Activity Capture settings to manage data sharing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16806e136">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16806e136 ">To set default activity sharing for new users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16806e136 ">Customize Application OR Modify All Data</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16806e136 ">To view the Einstein Activity Capture setup pages:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16806e136 ">
                <p>View Setup and Configurations </p>
                <p>and</p>
                <p style="margin-bottom:0;">Customize Application OR Modify All
                  Data</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16806e136 ">To edit group layouts:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16806e136 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

If you set up Einstein Activity Capture in Summer '25 or later or have completed the [update and migrate](https://help.salesforce.com/s/articleView?id=sales.eac_migrate_to_sync_email_as_activity.htm&release=264.0.0&type=5 "If you set up Einstein Activity Capture before Summer '25, update to turn on Sync Email as Salesforce Activity and migrate previously captured email to activity data. If you don't update before the date given in your Einstein Activity Capture Settings, we migrate your data and select your settings for you.") process, Sync Email as Salesforce Activity is turned on. Learn more about [Sharing and Record Access](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&language=en_US) and [Organization-Wide Default Access Settings](https://help.salesforce.com/s/articleView?id=platform.sharing_model_fields.htm&language=en_US).

If you have Einstein Activity Capture with Sync Email as Salesforce Activity turned off, use these settings to manage whether users share their emails and events with other users or keep them private. Users can change their activity sharing at any time from their personal settings.

1. From Setup, in the Quick Find box, enter Einstein Activity Capture, and then select **Settings** under Einstein Activity Capture.
2. Click the **Settings** tab.
3. Click **Edit Default** next to **Default Activity Sharing for New Users**.
4. Select a default option for new users.
    
    When activities are shared with everyone, others see full email and event details. When activities aren’t shared with everyone, others see basic details, such as dates and names, and can request full access from the activity owner. “Everyone” means all Salesforce users at your company, but you can change it to mean only Einstein Activity Capture users. Go to the Settings tab within the Einstein Activity Capture settings.
5. Click **Save**.
    
    When new users connect their account to Salesforce with Einstein Activity Capture, the activity sharing that you selected is their default. Users who already connected their account to Salesforce aren’t affected.
6. If you set the default sharing setting to Don’t Share, you can prevent new users, regardless of their own sharing settings, from changing it. From the Settings tab, turn on the **Enforce Default Activity Sharing for New Users** setting. Users can still share individual emails and events, and respond to sharing requests from other users.
7. If you set the default sharing setting to Share with Everyone, emails that are identified as automated replies or having sensitive content are kept private. This protects users from inadvertently sharing sensitive information. The email owner can later change the sharing setting to something less restrictive. If you want automated replies and sensitive emails to be shared, go to the Settings tab and turn off the **Prevent Automated Emails from Being Shared** and the **Prevent Sensitive Emails from Being Shared** settings.

Einstein Activity Capture configuration settings control what data gets captured. Salesforce admins can exclude specific emails and domains from inclusion in captured data and control how much data from email is captured by default (either the entire email or only the email header, such as sender and subject). Users can override the default email capture settings.

## Share Activities with Groups

Add the Enable email and event sharing field to group layouts. When the setting is selected on a private or unlisted Chatter group, the group members who use Einstein Activity Capture can share activities with all group members.

1. Make sure Chatter is enabled.
2. From Setup, enter Group Layouts in the Quick Find box, then select **Group Layouts**.
3. Add the Enable email and event sharing field to group layouts.

To use a group for sharing emails and events, the group’s owner can select Enable email and event sharing in the group’s settings. Then, Einstein Activity Capture users within the group can share their emails and events with all group members. Emails and events appear in the activity timeline of related records, not in Chatter group feeds. When a user shares an individual email or event with a Chatter group and then deletes the group, the setting for the individual email or event is removed.

#### See Also

- [Control How Your Captured Emails Are Shared](https://help.salesforce.com/s/articleView?id=sales.aac_share_with_everyone.htm&release=264.0.0&type=5 "Choose how to share email data that Einstein Activity Capture adds to the activity timeline of related Salesforce records. Share with all users, Chatter groups, or no one.")
- [Enable or Disable Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_enable.htm&release=264.0.0&type=5 "After you complete the Einstein Activity Capture setup flow, the feature is turned on. However, you can turn it on and off, as needed.")
- [Events and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_guidelines_sync.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your event data after it’s captured.")
- [Sharing and Record Access](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US)
- [Organization-Wide Default Access Settings](https://help.salesforce.com/s/articleView?id=platform.sharing_model_fields.htm&type=5&language=en_US)