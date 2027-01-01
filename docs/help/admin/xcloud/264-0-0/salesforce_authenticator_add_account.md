---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 292a2e8f77ef543ec1f6b37967763ded0e7408cf030b636b1be94066a7e8457b
title: Register Salesforce Authenticator as an Identity Verification Method for Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_add_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_add_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2814cc4fb386f36aba6da8448de3364de8b86bf395f39877da7f01486075466
description: Connect your Salesforce account to the Salesforce Authenticator app so that you can easily log in with multi-factor authentication (MFA). Then, every time you log in to Salesforce, the app sends a notification to your mobile device to verify it’s you. The process for connecting your account depends on whether you’re logged in to Salesforce when MFA is enabled.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Register Salesforce Authenticator as an Identity Verification Method for Salesforce Orgs

Connect your Salesforce account to the Salesforce Authenticator app so that you can easily log in with multi-factor authentication (MFA). Then, every time you log in to Salesforce, the app sends a notification to your mobile device to verify it’s you. The process for connecting your account depends on whether you’re logged in to Salesforce when MFA is enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Authenticator setup available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-factor authentication with Salesforce Authenticator is available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

Watch the video to see how to use Salesforce Authenticator for MFA logins.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note During periods of extremely high traffic, you can be temporarily unable to register Salesforce Authenticator. If the connection fails because of a service issue, try again later or register a different verification method.

Use these steps for accounts in the Salesforce ecosystem.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note We use the term Salesforce ecosystem accounts to refer to accounts that support all Salesforce Authenticator features. This list doesn't include all Salesforce-related accounts. For example, this list doesn't include Slack even though it's a Salesforce company.

- Salesforce.com
- Commerce Cloud
- Heroku
- Sales Cloud
- Marketing Cloud
- MuleSoft
- Quip
- Tableau

For accounts that aren't listed here, see [Use Salesforce Authenticator with Your Other Accounts](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_totp.htm&language=en_US).

#### See Also

- [Verify Your Identity with Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_verify_activity.htm&release=264.0.0&type=5 "After you install the Salesforce Authenticator app on your mobile device and connect your Salesforce account, use the app to securely log in to your account or access restricted resources in Salesforce. Also, you can block activity that you don’t recognize and report it to your admin.")
- [Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_overview.htm&release=264.0.0&type=5 "Welcome to the Salesforce Authenticator mobile app. Salesforce Authenticator is the fastest and easiest way to complete multi-factor authentication (MFA) and other types of identity verification. Verify your identity with the tap of a finger while using any Salesforce product that requires MFA. You can also use the app with other online accounts that support time-based one-time password (TOTP) authenticator apps.")
- [Salesforce Authenticator Troubleshooting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_troubleshooting.htm&release=264.0.0&type=5 "Review these troubleshooting tips for common issues related to Salesforce Authenticator.")
- [Requirements for Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_requirements.htm&release=264.0.0&type=5 "The Salesforce Authenticator mobile app is supported on various mobile platforms, with some device, operating system, and mobile browser requirements. You need an Internet connection to communicate with Salesforce for user verifications of account activity and location-based automated verifications. The app generates verification codes as time-based one-time passwords, or TOTPs without an Internet connection on your mobile device, so you can still log in to your other accounts when you're offline.")
- [Disconnect Salesforce Authenticator from a User’s Account (Salesforce Orgs)](https://help.salesforce.com/s/articleView?id=xcloud.disconnect_salesforce_authenticator_v2_or_later.htm&type=5&language=en_US)

## Get the Salesforce Authenticator App

You must have a mobile device with the Salesforce Authenticator app.

Download and install the Salesforce Authenticator app.

- For iPhone, get the app from the [App Store](https://itunes.apple.com/us/app/salesforce-authenticator/id782057975?mt=8).
- For Android devices, get the app from [Google Play](https://play.google.com/store/apps/details?id=com.salesforce.authenticator&hl=en).

## If You’re Able to Log In to Salesforce

If you're logged in to Salesforce when MFA is enabled, follow these steps.

1. In Salesforce, open your personal settings by clicking your avatar in the global header and then click **Settings**.
2. Go to Advanced User Details. If Advanced User Details isn’t found in the Quick Find or navigation, go to Personal Information instead. If you can’t find either, talk to your Salesforce admin or point of contact for Salesforce Authenticator registration.
3. Find App Registration: Salesforce Authenticator, and then click **Connect**.
4. If prompted, follow the steps to log in to your account again or enter a passcode sent via email or text message. Pause when you get to the Connect Salesforce Authenticator screen.
5. Open the Salesforce Authenticator app on your mobile device.
    1. If you're opening the app for the first time and don't have any connected accounts, the app asks if it's your first time connecting an account. Tap **Yes**. Salesforce Authenticator directs you to connect your account.
    2. If you previously installed Salesforce Authenticator for use with a different account, don’t be confused by the six-digit codes that you see when you open the app. Add an account to get access to the two-word phrase required to connect to Salesforce ecosystem accounts.
6. In the Salesforce Authenticator app, tap **Connect Your Account**. The app generates a unique two-word phrase.
7. In the Salesforce tab of your browser, enter the phrase in the Two-Word Phrase field, and then click **Connect**.
8. In the Salesforce Authenticator app, tap **Connect** to complete the account connection.
    
    To keep your account secure, we send you an email notification whenever a new identity verification method is added to your Salesforce account.

## If You’re Unable to Log In to Salesforce

Whether you're replacing your phone or you were logged out when MFA was enabled, follow these steps.

1. In your browser, attempt to log in to Salesforce.
    - If a screen appears prompting you to choose a verification method, select **Salesforce Authenticator** from the list and click **Continue**.
    - If you a screen appears prompting you to connect Salesforce Authenticator, continue to the next step.
2. In the Salesforce Authenticator app, add an account.
    1. If you're opening the app for the first time and don't have any connected accounts, the app asks if it's your first time connecting an account. Tap **Yes**. Salesforce Authenticator directs you to connect your account.
    2. If you previously installed Salesforce Authenticator for use with a different account, don’t be confused by the six-digit codes that you see when you open the app. Add an account to get access to the two-word phrase required to connect to Salesforce ecosystem accounts.
3. In the Salesforce Authenticator app, tap **Connect Your Account**. The app generates a unique two-word phrase.
4. In the Salesforce tab of your browser, enter the phrase in the Two-Word Phrase field, and then click **Connect**.
5. In the Salesforce Authenticator app, tap **Connect** to complete the account connection.
    
    To keep your account secure, we send you an email notification whenever a new identity verification method is added to your Salesforce account.

After you’ve registered Salesforce Authenticator, be sure to [Back Up Your Connected Accounts in the Salesforce Authenticator Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_backup.htm&release=264.0.0&type=5 "We recommend backing up your connected accounts in the Salesforce Authenticator mobile app. That way, if you change your device, your device gets lost or damaged, or you delete and reinstall the app, you can easily transfer your accounts.").