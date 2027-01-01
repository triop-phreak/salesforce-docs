---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f77b1d82d8f6edb8ef86cce3da0a998f7fd04d7577f2314cfbeffbee15b6852
title: Manage Your Site Email Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_manage_email_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_manage_email_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e0749ff44b61fb75bb7d94b316be1a67765fa49d87061ed22b6315c44ead40b
description: Use email notifications to keep up with important updates in your Experience Cloud sites.
products:
  - Experiences
release: "264"
---
# Manage Your Site Email Notifications

Use email notifications to keep up with important updates in your Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Visualforce sites</a></td></tr></tbody></table>

You can choose to receive email notifications whenever someone posts on your profile, comments after you on a post you’ve commented on, posts to a group you belong to, and more. Email notification preferences are set by community.

To set your email preferences, go to your profile page within a community, click the dropdown button (![drop down menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/arrow_down.png)) in the upper-right corner and select **My Settings**, then click **Email Settings**. You can turn individual notifications on or off.

Your chosen settings apply to the current community. If you don’t belong to any groups yet, you won’t see the option to set groups on this page until after you join your first group. You can also set your group email preferences using the **Email Me...** dropdown on each group’s page. You can choose to receive a daily or weekly digest email or an email every time someone posts. This option is visible if you’re a group member.

Your email options are similar to the Chatter email settings in your internal organization under your personal settings (**Your Name** | **My Settings** | **Email Settings** for Chatter Free users). Within communities, however, note the following differences.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_warning.png)

Warning Avoid spamming new group members in a community, especially if you are adding group members en masse. Deselect the following org-wide Chatter email notifications: **Allow Emails** and **Allow Posts via Email**. Access these settings by searching Email Settings in the Quick Find search box in Salesforce Setup.

- The default notification frequency for new groups you join can’t be set via the user interface. It can be set only via Salesforce APIs (SOAP API and REST API).
- Personal digests aren’t currently available.
- You don’t receive notifications when new articles are added to topics.
- If your community has Chatter messages enabled, you’re notified of file shares in a message. If Chatter messages aren’t enabled, you are notified of file shares by email.
- If flagging is enabled in the community, the **Flags an item as inappropriate** option appears for all members of the community, but only sends notifications if:
    - You’re a group owner or manager and a member flags a post, comment, or file in your group.
    - You’re a moderator and a member flags a post, comment, or file you have access to. Depending on the type of notification you want to receive, you also need following permissions:
        
         
        | Email Notifications About | Required Permission |
        | --- | --- |
        | Flagged posts and comments | “Moderate Community Feeds” |
        | Flagged files | “Moderate Community Feeds” |
        | Flagged Chatter messages | “Moderate Community Feeds” and “Moderate Communities Chatter Messages” |
        | Flagged direct messages | “Moderate Communities Chatter Messages” |
        
        If the **Flag as Inappropriate** link doesn't work in your email, try flagging the message from the UI.

#### See Also

- [Navigate to Chatter Email Settings](https://help.salesforce.com/s/articleView?id=experience.collab_email_settings.htm&type=5&language=en_US)