---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6819a678dc80765751ec48e73ae4c2e4380d5acddee44c895aa8268c6c24a1a1
title: Back Up Your Connected Accounts in the Salesforce Authenticator Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_backup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_backup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5c0576290d1268bae4a4678215a3ea1d0aefb58aca770dbf6d9ed14fdca2001
description: We recommend backing up your connected accounts in the Salesforce Authenticator mobile app. That way, if you change your device, your device gets lost or damaged, or you delete and reinstall the app, you can easily transfer your accounts.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Back Up Your Connected Accounts in the Salesforce Authenticator Mobile App

We recommend backing up your connected accounts in the Salesforce Authenticator mobile app. That way, if you change your device, your device gets lost or damaged, or you delete and reinstall the app, you can easily transfer your accounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Starting with app version 4.0, Salesforce Authenticator uses your email address to back up and transfer your accounts. Older app versions use your mobile number instead. If you’re running an app version below 4.0, see [Use Your Mobile Number to Back Up and Restore Your Accounts in Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=000397160&type=1&language=en_US). We recommend always running the latest version of the app.

The backup feature can be enabled only if you have at least one Salesforce ecosystem account connected to the app. These accounts make up the Salesforce ecosystem.

- Salesforce.com
- Commerce Cloud
- Heroku
- Sales Cloud
- Marketing Cloud
- MuleSoft
- Quip
- Tableau

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note We use the term Salesforce ecosystem accounts to refer to accounts that support all Salesforce Authenticator features. This list doesn't include all Salesforce-related accounts. For example, this list doesn't include Slack even though it's a Salesforce company.

1. From your accounts list, start the backup process in one of two ways.
    - Tap the Notifications icon (![Salesforce Authenticator notification pane icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_notifications_icon_empty.png)), and then tap **Enable Backups**.
    - Tap the Settings icon (![Salesforce Authenticator settings page icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_settings_gear_icon.png)), and then tap **Back Up Accounts**.
2. If prompted, enter your email address and tap **Send Code**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note You get this prompt only if your email address isn't verified. If your email address is already verified, skip to step 4.
    
    Salesforce Authenticator sends you an email with a one-time, six-digit verification code.
3. Find the verification code in the email you received. In Authenticator, enter the code and tap **Verify**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_tip.png)
    
    Tip If you’re viewing the email on the same device as the Authenticator app, instead of manually entering the code, you can tap the code in the email message to re-open the app. When you tap the link, your device asks for authorization to open the Salesforce Authenticator app.
    
    - Android: if prompted to select which app to open the link with, tap **Salesforce Authenticator** from the list. If your web browser opens, tap **Open Salesforce Authenticator**.
    - iOS: when asked for permission to open Salesforce Authenticator, tap **Open**.
4. Set a passcode that’s four digits or longer, and re-enter it on the next screen. This passcode is required to transfer your backed-up accounts in the future.

You can update your backup info at any time.

- To change your email address, from the Settings menu, tap **Change Email Address**. Enter a new email address and repeat the verification process.
- To change your passcode, from the Settings menu, tap **Change backup passcode**. Enter a new passcode, then re-enter it on the next screen.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note

When you transfer your connected accounts, your encrypted TOTP data is stored on Salesforce servers. Salesforce handles this data in compliance with our [privacy policy](https://www.salesforce.com/company/privacy/full_privacy/). During backup and transfer events, you use your passcode to verify that you own the backed-up accounts.