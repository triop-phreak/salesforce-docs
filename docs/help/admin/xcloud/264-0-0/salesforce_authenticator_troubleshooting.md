---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03841adfbc4bdad67bdfa056884badbda9d9bb118ac462e4fbc89a76be25256b
title: Salesforce Authenticator Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdc372736f4092e7f618fab47618b2434ac3cb29bc28cc75fffdcc7f35b9d96f
description: Review these troubleshooting tips for common issues related to Salesforce Authenticator.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Salesforce Authenticator Troubleshooting

Review these troubleshooting tips for common issues related to Salesforce Authenticator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Authenticator setup available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-factor authentication with Salesforce Authenticator available in: all editions</td></tr></tbody></table>

## Push notifications are delayed or not occurring.

- Make sure that notifications are allowed for Salesforce Authenticator. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22427e59">iOS Users</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22427e61">Android Users</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="iOS Users" class="slds-cell-wrap" style="vertical-align:top;" headers="d22427e59 ">
                  <ul>
                    <li>To check whether you allow push notifications, in the Salesforce Authenticator app,
                      tap the Settings icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="height:16px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_settings_gear_icon.png" alt="Salesforce Authenticator settings page icon"></span>). Your notification
                      status is displayed under Push Notifications.</li>
                    <li>To turn on push notifications, tap <strong class="uicontrol">Change in Settings</strong>.
                      Salesforce Authenticator redirects you to your device’s Notifications settings for
                      Authenticator. In your device settings, turn on <strong class="uicontrol">Allow
                        Notifications</strong>. </li>
                    <li>To get notifications even when you’re using Focus settings, such as Do Not Disturb,
                      Work, or Sleep, turn on <strong class="uicontrol">Time Sensitive Notifications</strong> in your
                      device’s Notifications settings for Authenticator. This setting overrides any
                      notification settings for a specific Focus.</li>
                  </ul>
                  <p style="margin-bottom:0;">For more help, see <a href="https://support.apple.com/guide/iphone/change-notification-settings-iph7c3d96bab/ios" target="_blank"><em>Apple Support</em>: Change
                      notification settings on iPhone</a> .</p>
                </td>
                <td data-label="Android Users" class="slds-cell-wrap" style="vertical-align:top;" headers="d22427e61 ">
                  <ul>
                    <li>To check whether you allow push notifications, in the Salesforce Authenticator app,
                      tap the Settings icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="height:16px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_settings_gear_icon.png" alt="Salesforce Authenticator settings page icon"></span>). Your notification
                      status is displayed under Push Notifications. </li>
                    <li>To turn on push notifications, tap <strong class="uicontrol">Change in Settings</strong>.
                      Salesforce Authenticator redirects you to your device’s Notifications settings for
                      Authenticator. In your device settings, turn on notifications for Salesforce
                      Authenticator. <p>To make sure that you don’t miss verification requests, Salesforce
                        Authenticator sends notifications even when you’re in Focus mode.</p>
                    </li>
                  </ul>
                  <p style="margin-bottom:0;">For more help, see <a href="https://support.google.com/android/answer/9079661?hl=en#zippy=%2Cturn-notifications-on-or-off-for-certain-apps" target="_blank"><em>Google Support</em>: Control notifications on
                      Android</a>.</p>
                </td>
              </tr>
            </tbody>
          </table>
- Check your phone’s network connection. Slow Wi-Fi or cellular connections affect the speed of push notifications.
- If you don’t receive a push notification, use the app’s time-based one-time passwords (TOTP) feature to complete the verification. See [Use TOTP Codes When Push Notifications Are Unavailable in Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_notifications_unavailable.htm&release=264.0.0&type=5 "If your mobile device doesn’t have a data connection or if push notifications from Salesforce Authenticator aren’t working, you can still log in with multi factor authentication (MFA). Simply enter a time-based one-time password (TOTP) code from the app to verify your identity. Salesforce Authenticator automatically generates TOTP codes for each of your connected accounts, even when push notifications are unavailable.").

## I have a new device or I reinstalled the app.

We recommend backing up your accounts in Salesforce Authenticator. That way, if you change your device, your device gets lost or stolen, or if you uninstall and reinstall the app, you’re able to recover your accounts. For help with backing up and transferring your accounts, see these resources.

- [Back Up Your Connected Accounts in the Salesforce Authenticator Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_backup.htm&release=264.0.0&type=5 "We recommend backing up your connected accounts in the Salesforce Authenticator mobile app. That way, if you change your device, your device gets lost or damaged, or you delete and reinstall the app, you can easily transfer your accounts.")
- [Restore Connected Accounts in the Salesforce Authenticator Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.basics_sa_transfer_connected_accounts.htm&release=264.0.0&type=5 "If you back up your Connected Accounts in the Salesforce Authenticator mobile app, you can transfer them to another mobile device. You can also transfer your accounts on the same device if you delete and reinstall the app.")
- [Troubleshoot Issues With Transferring Your Accounts in Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=xcloud.basics_sa_restore_accounts_troubleshoot.htm&release=264.0.0&type=5 "If you forgot your backup passcode, or you can’t access your verified email address or mobile number, there are still a few ways to reconnect your accounts to Salesforce Authenticator after getting a new device or reinstalling the app.")

## I can’t log in or I’m having trouble with my password.

It’s easy to confuse Authenticator’s functionality with your password because both are involved in the login process. As an identity verification method, Authenticator adds a layer of security in case your password is stolen, but the app doesn’t store or control your password.

For help with general login issues, such as a forgotten password, see [Troubleshoot Login Issues](https://help.salesforce.com/s/articleView?id=xcloud.getstart_login.htm&release=264.0.0&type=5 "Can’t log in? Forgot your username or password, or you’re locked out from too many login attempts? To resolve login problems, try these solutions."). If you still can’t log in, contact your Salesforce administrator. If that doesn’t work, contact Salesforce Customer Support.