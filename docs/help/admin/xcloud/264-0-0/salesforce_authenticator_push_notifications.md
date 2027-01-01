---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33173c0bf14e1c6bd9b2cd42ef7c8c0ddd6af4f1dfa45825cb2ff13e03342d3f
title: Manage Push Notifications for Salesforce Authenticator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_push_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_push_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 853e1b1431af4fbd3618f7003b4870311bedba24a1056ab33e39a3db8f73105b
description: To improve your verification experience, we recommend that you enable push notifications. Push notifications are a fast and easy way to approve verification requests. Check whether you allow push notifications for Salesforce Authenticator, and enable them with a one-tap link to your device settings.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Push Notifications for Salesforce Authenticator

To improve your verification experience, we recommend that you enable push notifications. Push notifications are a fast and easy way to approve verification requests. Check whether you allow push notifications for Salesforce Authenticator, and enable them with a one-tap link to your device settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Authenticator setup available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-factor authentication with Salesforce Authenticator available in: all editions</td></tr></tbody></table>

The push notifications feature can be enabled only if you have at least one Salesforce ecosystem account connected to the app. These accounts make up the Salesforce ecosystem.

- Salesforce.com
- Commerce Cloud
- Heroku
- Sales Cloud
- Marketing Cloud
- MuleSoft
- Quip
- Tableau

When you allow push notifications, you’re instantly notified about verification requests so that you can approve them right away.

If you don’t allow push notifications, Salesforce Authenticator still sends verification requests, but you don’t see them unless you manually open the app. Without push notifications, you can miss verification requests before they time out.

To manage your notification settings, follow the steps for your operating system.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note To approve requests without responding to push notifications, consider using Einstein Automation to automatically trust requests that you approve three or more times. To use this feature, we still recommend enabling push notifications so that you get the first few requests. See [Let Salesforce Authenticator Intelligently Save Your Trusted Requests](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_einstein.htm&language=en_US).

## iOS Users

1. To check whether you allow push notifications, in the Salesforce Authenticator app, tap ![Salesforce Authenticator settings page icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_settings_gear_icon.png).
    
    Your notification status is displayed under Push Notifications.
2. To turn on push notifications, tap **Change in Settings**.
    
    Salesforce Authenticator redirects you to your device’s Notifications settings for Authenticator.
3. In your device settings, turn on **Allow Notifications**.
4. To get notifications even when you’re using Focus settings, such as Do Not Disturb, Work, or Sleep, turn on **Time Sensitive Notifications**. This setting overrides any notification settings for a specific Focus. We recommend that you enable this setting so that you don’t miss verification requests.

For more help with iOS notification settings, see [_Apple Support_: Change notification settings on iPhone](https://support.apple.com/guide/iphone/change-notification-settings-iph7c3d96bab/ios).

## Android Users

1. To check whether you allow push notifications, in the Salesforce Authenticator app, tap ![Salesforce Authenticator settings page icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_settings_gear_icon.png).
    
    Your notification status is displayed under Push Notifications.
2. To turn on push notifications, tap **Change in Settings**.
    
    Salesforce Authenticator redirects you to your device’s Notifications settings for Authenticator.
3. In your device settings, turn on notifications for Salesforce Authenticator.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note To make sure that you don’t miss verification requests, Salesforce Authenticator sends notifications even when you’re in Focus mode.

For more help with Android notification settings, see [_Google Support_: Control notifications on Android](https://support.google.com/android/answer/9079661?hl=en#zippy=%2Cturn-notifications-on-or-off-for-certain-apps).