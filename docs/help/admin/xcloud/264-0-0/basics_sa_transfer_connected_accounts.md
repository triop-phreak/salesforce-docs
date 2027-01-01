---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ea5bd2dda34a06e4673cc2c73400d9ab12e8c5b6fd1abd546da9648b2c61bda
title: Transfer Connected Accounts in the Salesforce Authenticator Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_sa_transfer_connected_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_sa_transfer_connected_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f227bd22722b9bc4301d3d8e6e4d0832187c0183a1fd9512a11c8a122aaf9327
description: If you back up your Connected Accounts in the Salesforce Authenticator mobile app, you can transfer them to another mobile device. You can also transfer your accounts on the same device if you delete and reinstall the app.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Transfer Connected Accounts in the Salesforce Authenticator Mobile App

If you back up your Connected Accounts in the Salesforce Authenticator mobile app, you can transfer them to another mobile device. You can also transfer your accounts on the same device if you delete and reinstall the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Starting with app version 4.0, Salesforce Authenticator uses your email address to back up and restore your accounts. Older app versions use your mobile number instead. If you’re running an app version below 4.0, see [Use Your Mobile Number to Back Up and Restore Your Accounts in Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=000397160&type=1&language=en_US). We recommend always running the latest version of the app.

The back up and transfer feature is available if you have a Salesforce ecosystem account connected to the app. These accounts make up the Salesforce ecosystem.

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

Before you begin:

- To transfer backed-up accounts, you need your backup passcode. You also need access to the email address or mobile number that you verified when you created the backup. If you forgot your passcode or you can’t access your verified email address or mobile number, see [Troubleshoot Issues with Restoring Your Accounts in Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=xcloud.basics_sa_restore_accounts_troubleshoot.htm&release=264.0.0&type=5 "If you forgot your backup passcode, or you can’t access your verified email address or mobile number, there are still a few ways to reconnect your accounts to Salesforce Authenticator after getting a new device or reinstalling the app.").
- Your connected accounts remain active on only one device at a time. If you transfer backed-up accounts to a new device, you can no longer use the accounts on the previous device.
- You can’t transfer backups on a device that already has connected accounts.
- Custom connection names, requests set for automatic approval, custom usernames, and the sort order of your connections aren’t preserved. These settings return to their initial values. You can rename and resort your connected accounts after you transfer them.

## I installed Salesforce Authenticator on a new device, and I have access to my old device.

Use your old device to transfer your accounts.

1. Open the Salesforce Authenticator app.
2. For the prompt that asks if it's your first time connecting an account to Salesforce Authenticator, select **No**.
3. For the prompt that asks if you have access to a different mobile device where you previously used Salesforce Authenticator, select **Yes**.
4. Follow the prompt to enable backups and set up a backup passcode on your old device, and then tap **Next**.
5. Select an option to transfer your accounts.
    - If you created your backup using your email address, tap **Restore with Email Address**.
    - If you created your backup using your mobile number, tap **Restore with Mobile Number (SMS)**, then switch to [this knowledge article](https://help.salesforce.com/s/articleView?id=000397160&type=1&language=en_US) for the remaining steps.
6. When prompted, enter your email address and tap **Send Code**.
    
    Authenticator sends you an email with a one-time, six-digit verification code.
7. Find the verification code in the email you received. In Salesforce Authenticator, enter the code and tap **Verify**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_tip.png)
    
    Tip If you’re viewing the email on the same device as the Authenticator app, instead of manually entering the code, you can tap the code in the email message to reopen the app. When you tap the link, your device asks for authorization to open the Salesforce Authenticator app.
    
    - Android: if prompted to select which app to open the link with, tap **Salesforce Authenticator** from the list. If your web browser opens, tap **Open Salesforce Authenticator**.
    - iOS: when asked for permission to open Salesforce Authenticator, tap **Open**.
8. Enter your backup passcode.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_warning.png)
    
    Warning For security reasons, if you enter the wrong passcode 10 times, your backup is permanently erased.
9. Enable permissions for Salesforce Authenticator.
10. Follow the prompts to re-enable backups on your new device.
    
    When you see your connected accounts, the transfer process is complete.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note

When you transfer your connected accounts, your encrypted TOTP data is stored on Salesforce servers. Salesforce handles this data in compliance with our [privacy policy](https://www.salesforce.com/company/privacy/full_privacy/). During backup and transfer events, you use your passcode to verify that you own the backed-up accounts.

## I installed Salesforce Authenticator on a new device and I don't have access to my old device.

If you already got rid of your old device, or if it got lost or stolen, not to worry. As long as you have your backup passcode and you can access the email address or phone number that you used to back up your accounts, you can transfer your accounts to your new device.

1. Open the Salesforce Authenticator app.
2. For the prompt that asks if you have access to a different mobile device where you previously used Salesforce Authenticator, tap **No**.
3. For the prompt that asks if you want to try to transfer accounts to your new device, tap **Yes**.
    
    If you tap **No**, Salesforce Authenticator prompts you to manually reconnect your accounts. This process doesn't transfer your backed-up accounts.
4. Select an option to transfer your accounts.
    - If you created your backup using your email address, tap **Restore with Email Address**.
    - If you created your backup using your mobile number, tap **Restore with Mobile Number (SMS)**, then switch to [this knowledge article](https://help.salesforce.com/s/articleView?id=000397160&type=1&language=en_US) for the remaining steps.
5. When prompted, enter your email address and tap **Send Code**.
    
    Authenticator sends you an email with a one-time, six-digit verification code.
6. Find the verification code in the email you received. In Salesforce Authenticator, enter the code and tap **Verify**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_tip.png)
    
    Tip If you’re viewing the email on the same device as the Authenticator app, instead of manually entering the code, you can tap the code in the email message to reopen the app. When you tap the link, your device asks for authorization to open the Salesforce Authenticator app.
    
    - Android: if prompted to select which app to open the link with, tap **Salesforce Authenticator** from the list. If your web browser opens, tap **Open Salesforce Authenticator**.
    - iOS: when asked for permission to open Salesforce Authenticator, tap **Open**.
7. Enter your backup passcode.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_warning.png)
    
    Warning For security reasons, if you enter the wrong passcode 10 times, your backup is permanently erased.
8. Enable permissions for Salesforce Authenticator.
9. Follow the prompts to re-enable backups on your new device.
    
    When you see your connected accounts, the transfer process is complete.

## I reinstalled Salesforce Authenticator on the same device.

Use your email address or mobile number to transfer accounts.

1. Open the Salesforce Authenticator app.
2. For the prompt that asks if you have access to a different mobile device where you previously used Salesforce Authenticator, tap **No**.
3. For the prompt that asks if you want to try to transfer accounts to your new device, tap **Yes**.
    
    If you tap **No**, Salesforce Authenticator prompts you to manually reconnect your accounts. This process doesn't transfer your backed-up accounts.
4. Select an option to transfer your accounts.
    - If you created your backup using your email address, tap **Restore with Email Address**.
    - If you created your backup using your mobile number, tap **Restore with Mobile Number (SMS)**, then switch to [this knowledge article](https://help.salesforce.com/s/articleView?id=000397160&type=1&language=en_US) for the remaining steps.
5. When prompted, enter your email address and tap **Send Code**.
    
    Authenticator sends you an email with a one-time, six-digit verification code.
6. Find the verification code in the email you received. In Salesforce Authenticator, enter the code and tap **Verify**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_tip.png)
    
    Tip If you’re viewing the email on the same device as the Authenticator app, instead of manually entering the code, you can tap the code in the email message to reopen the app. When you tap the link, your device asks for authorization to open the Salesforce Authenticator app.
    
    - Android: if prompted to select which app to open the link with, tap **Salesforce Authenticator** from the list. If your web browser opens, tap **Open Salesforce Authenticator**.
    - iOS: when asked for permission to open Salesforce Authenticator, tap **Open**.
7. Enter your backup passcode.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_warning.png)
    
    Warning For security reasons, if you enter the wrong passcode 10 times, your backup is permanently erased.
8. Enable permissions for Salesforce Authenticator.
9. Follow the prompts to re-enable backups on your new device.
    
    When you see your connected accounts, the transfer process is complete.