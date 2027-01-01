---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1b69667c034d52fd73ac205c8417f8e6f6bb221b9731671afd9f1d1fef6daeb
title: Automate Multi-Factor Authentication with Salesforce Authenticator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_automate_trusted_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_automate_trusted_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acf66717030f6e372a4d345f253b6e4fbcb4b7814fcc10972447b54546cd5fd9
description: Authenticator can automatically approve multi-factor authentication (MFA) requests. Automation relies on several conditions, including your device and browser information, your location, and the service that you’re logging into. When all factors of an incoming request match a request that was approved three times, Authenticator automatically verifies the activity and approves it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Automate Multi-Factor Authentication with Salesforce Authenticator

Authenticator can automatically approve multi-factor authentication (MFA) requests. Automation relies on several conditions, including your device and browser information, your location, and the service that you’re logging into. When all factors of an incoming request match a request that was approved three times, Authenticator automatically verifies the activity and approves it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Authenticator setup available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-factor authentication with Salesforce Authenticator available in: all editions</td></tr></tbody></table>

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

To use the app as a verification method for an MFA login requirement, first [connect it to your Salesforce account](https://help.salesforce.com/articleView?id=xcloud.salesforce_authenticator_add_account.htm&language=en_US).

You’re prompted to allow location services when you first connect a Salesforce Ecosystem account or when restoring accounts that include a Salesforce Ecosystem account.

Automated verification works best when Salesforce Authenticator always has access to your precise location and you permit it to run in the background. Your mobile device’s location data doesn’t leave the app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note During periods of extremely high traffic, automated approvals and push notifications may be temporarily unavailable in the Authenticator app. If your activity isn’t automated, and you don’t receive a push notification, you can verify your identity with [TOTP codes instead](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_notifications_unavailable.htm&release=264.0.0&type=5 "If your mobile device doesn’t have a data connection or if push notifications from Salesforce Authenticator aren’t working, you can still log in with multi factor authentication (MFA). Simply enter a time-based one-time password (TOTP) code from the app to verify your identity. Salesforce Authenticator automatically generates TOTP codes for each of your connected accounts, even when push notifications are unavailable.").

To automate a request in Salesforce Authenticator, approve the request three times and leave automation enabled. The Einstein icon is blue when it is enabled ![The blue Einstein icon indicates automation is enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_einstein_icon_blue.png) and gray when disabled ![The gray Einstein icon indicates automation is disabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_einstein_icon_gray.png).

1. Respond to a request notification by opening the app on your mobile device.
    
    The app shows you five factors describing the request.
    
     
    | Factor | Description |
    | --- | --- |
    | Service | The service that’s trying to verify your identity, such as your Salesforce org. |
    | Username | Your username for the account. You can have multiple accounts with a single service. |
    | Action | The action that requires identity verification, such as logging in to your account. |
    | Location | Your approximate location at the time of the request, such as your home or office. |
    | Client | Information about your device and the browser or app that you’re using to access your account. |
2. If you trust all the factors shown, leave the Einstein icon enabled.
3. Tap **Approve**.
    
    In Salesforce, you’re logged in or granted access to the desired resource. After you approve the request three times with the same five factors, the app automatically verifies the activity without prompting you for approval.

If all factors of a request match one of your previous requests except the client, save the request with a new client:

- On the first notification, manually approve the request.
- On the second notification, switch on **New recurring client detected. Automate future requests from this client?** and approve the request again.

The detected client of your incoming requests can change based on your web browser configuration. Using private browsing modes, using virtual desktop infrastructure (VDI), and switching between browser applications can inhibit automation performance.

Your Salesforce admin sets automation policies for the service that you’re accessing. If the service doesn’t allow automation for certain actions, Authenticator can’t automate request approvals for those actions. Contact your Salesforce admin to learn which types of requests are restricted from automation.

#### See Also

- [Optimize and Troubleshoot Automation in Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_automation_troubleshoot.htm&release=264.0.0&type=5 "If Salesforce Authenticator isn’t automating your activity as expected, review our troubleshooting suggestions.")