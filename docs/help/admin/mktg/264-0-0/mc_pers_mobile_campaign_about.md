---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7dc402d5a6bd996325c58cc317832a23bd95ee6bfacbb716ef8ae3139648582
title: About Mobile Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mobile_campaign_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec558b9b48c6a8f1797a8ebd549f8cda82fb61c9e8c878fc09565ba3c6af21f6
description: "There are three types of mobile campaigns you can create with Marketing Cloud Personalization: In-App Message, Push, and Data campaigns."
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# About Mobile Campaigns

There are three types of mobile campaigns you can create with Marketing Cloud Personalization: In-App Message, Push, and Data campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

## Mobile In-App Message Campaigns

Mobile In-App Message campaigns offer functionality similar to basic web messages, including:

- Format background color, position, and text
- Preview messages on different iOS devices
- Link to in-app content, external sites, email, or another app, such as Maps
- Insert dynamic content for your message and add data fields, such as username or product name
- Target with segment data, including screen views, actions, and locations
- Target different audiences within the same campaign using multiple experiences

If you want to use Mobile In-App Message campaigns for inline page changes and recommendations, you must configure an API connection. Push notifications aren’t available in Mobile In-App Message campaigns.

## Mobile Push Campaigns

Use Mobile Push campaigns to send push notifications to your iOS and Android app users.

- [Android](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/v1.3.0/push-notifications.html)—Supports Firebase; Requires app integration with Personalization Android SDK 1.3 and later.
- [iOS](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/push-notifications.html)—Supports APNs and Firebase; Requires app integration with Personalization iOS SDK 1.3 and later
    
    The [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/push-notifications.html) section in the Personalization SDK documentation covers:
    
    - APNs and Firebase configuration
    - Credentials
    - Personalization SDK configuration
    - Advanced details about mobile push notifications in Personalization

## Mobile Data Campaigns

Create Mobile Data campaigns so your iOS and Android apps can process Personalization campaign data. Personalization triggers campaigns and delivers the data to your app.

How does it work? A developer writes campaign handlers as app code to flexibly consume campaign data. After that code is in place, Mobile Data campaigns can deliver dynamic content to your app. At a high level, the process has five steps:

- The mobile app code registers campaign handlers for content zones.
- The mobile app's Personalization integration sends events, such as screen or product views, to Personalization.
- The events trigger Mobile Data campaigns.
- The campaign data calls the campaign handler code in JSON format to process and render the mobile campaign.
- The mobile app calls Personalization APIs to track impressions, dismissals, and clicks.

You can use Mobile Data campaigns for:

 
| Use | Description |
| --- | --- |
| Messaging | If your app already has its own banner or infobar system, you can use Personalization campaigns to feed information about sales, promotions, user credit or points, and other data. |
| Recommendations | Apps can have content zones or targets to display recommended items. A campaign can deliver recommendations to the campaign handler code. |

#### See Also

- [_Developer Documentation_: Personalization Mobile Integrations](https://developer.salesforce.com/docs/marketing/personalization/guide/mobile-integration.html)