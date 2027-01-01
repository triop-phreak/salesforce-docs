---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0a7025268f06b91db69e041f552b7f308bf88d6158e9e9b28ad696d7042f445
title: Verify Your Identity with Salesforce Authenticator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_verify_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_verify_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f033b5f5cd3fb719a32e0f9eb677641044ec8cd2fc071871d9b67360b947f2c
description: After you install the Salesforce Authenticator app on your mobile device and connect your Salesforce account, use the app to securely log in to your account or access restricted resources in Salesforce. Also, you can block activity that you don’t recognize and report it to your admin.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Verify Your Identity with Salesforce Authenticator

After you install the Salesforce Authenticator app on your mobile device and connect your Salesforce account, use the app to securely log in to your account or access restricted resources in Salesforce. Also, you can block activity that you don’t recognize and report it to your admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Authenticator setup available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-factor authentication with Salesforce Authenticator available in: all editions</td></tr></tbody></table>

The automation feature is enabled only if you have at least one Salesforce ecosystem account connected to the app. These accounts make up the Salesforce ecosystem.

- Salesforce.com
- Commerce Cloud
- Heroku
- Sales Cloud
- Marketing Cloud
- MuleSoft
- Quip
- Tableau

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note The automation feature is available only when your Salesforce admin enables it.

Before you begin:

- [Connect the app](https://help.salesforce.com/articleView?id=xcloud.salesforce_authenticator_add_account.htm&language=en_US) to your Salesforce account.
- [Allow push notifications](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_push_notifications.htm&release=264.0.0&type=5 "To improve your verification experience, we recommend that you enable push notifications. Push notifications are a fast and easy way to approve verification requests. Check whether you allow push notifications for Salesforce Authenticator, and enable them with a one-tap link to your device settings.") on your mobile device.

To verify your identity with Salesforce Authenticator, take these steps.

Before you begin:

- [Connect the app](https://help.salesforce.com/articleView?id=xcloud.salesforce_authenticator_add_account.htm&language=en_US) to your Salesforce account.
- [Allow push notifications](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_push_notifications.htm&release=264.0.0&type=5 "To improve your verification experience, we recommend that you enable push notifications. Push notifications are a fast and easy way to approve verification requests. Check whether you allow push notifications for Salesforce Authenticator, and enable them with a one-tap link to your device settings.") on your mobile device.

To verify your identity with Salesforce Authenticator, take these steps.

1. Log in to your Salesforce account, or try to access a restricted resource in Salesforce.
    
    Salesforce Authenticator sends a notification to your mobile device.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note If you’re expecting a notification but don’t receive one, swipe down from your accounts list to manually refresh the app. If that doesn’t work, push notifications can be temporarily unavailable due to extremely high traffic. You can verify your identity with [TOTP codes](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_notifications_unavailable.htm&release=264.0.0&type=5 "If your mobile device doesn’t have a data connection or if push notifications from Salesforce Authenticator aren’t working, you can still log in with multi factor authentication (MFA). Simply enter a time-based one-time password (TOTP) code from the app to verify your identity. Salesforce Authenticator automatically generates TOTP codes for each of your connected accounts, even when push notifications are unavailable.") instead.
2. Respond to the notification, or open Salesforce Authenticator to view the verification request.
    
    The app shows details of your account activity including your username, the service that you’re trying to access, and information about the device used for the activity, such as your computer. If location services are enabled and available, the app shows your approximate location.
3. If you recognize the details, tap **Approve** on your mobile device. If you don’t recognize the details, tap **Deny**.
    
    If you approve the request, you’re logged in to Salesforce or granted access to the desired resource.
    
    If you deny a login request, Salesforce Authenticator asks you what to do about the unrecognized activity. To prevent unauthorized access to your account and alert your admin of the potential security breach, tap **Block Activity and Flag**. This action also creates a log entry in [Identity Verification History](https://help.salesforce.com/articleView?id=xcloud.security_verification_history.htm&language=en_US). To prevent access to your account without flagging, tap **Just Block Activity**.

#### See Also

- [Use Salesforce Authenticator TOTP Codes If You’re Offline or Push Notifications Are Unavailable](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_notifications_unavailable.htm&release=264.0.0&type=5 "If your mobile device doesn’t have a data connection or if push notifications from Salesforce Authenticator aren’t working, you can still log in with multi factor authentication (MFA). Simply enter a time-based one-time password (TOTP) code from the app to verify your identity. Salesforce Authenticator automatically generates TOTP codes for each of your connected accounts, even when push notifications are unavailable.")