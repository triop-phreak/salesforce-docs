---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9841f44103583dec43a6bc32d34d4d5c5f03f12fd30e33755786d2c5ec9b83d
title: Use Salesforce Authenticator TOTP Codes If You’re Offline or Push Notifications Are Unavailable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_notifications_unavailable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_notifications_unavailable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6eba6908cbf44ef71cdcfb5c0456072ae346b679a30e3df740547f3a2cbc863
description: If your mobile device doesn’t have a data connection or if push notifications from Salesforce Authenticator aren’t working, you can still log in with multi factor authentication (MFA). Simply enter a time-based one-time password (TOTP) code from the app to verify your identity. Salesforce Authenticator automatically generates TOTP codes for each of your connected accounts, even when push notifications are unavailable.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Use Salesforce Authenticator TOTP Codes If You’re Offline or Push Notifications Are Unavailable

If your mobile device doesn’t have a data connection or if push notifications from Salesforce Authenticator aren’t working, you can still log in with multi factor authentication (MFA). Simply enter a time-based one-time password (TOTP) code from the app to verify your identity. Salesforce Authenticator automatically generates TOTP codes for each of your connected accounts, even when push notifications are unavailable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

1. Log in to Salesforce, or try to access a restricted resource in Salesforce.
2. If prompted to check your mobile device, click **Having Trouble**?
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_tip.png)
    
    Tip If push notifications are unavailable because of a temporary service outage, you’re automatically redirected to the next screen and prompted for a verification code.
3. When prompted to enter a verification code, open Salesforce Authenticator to view your accounts list.
4. Enter the six-digit code for the account that you’re logging in to.
5. Click **Verify**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note TOTP codes are re-generated periodically. Enter a code before it expires, or wait for the next code to appear.