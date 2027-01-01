---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8b7c7ff4903840ec97294d579fab2e501e51a7a0a896814a8b9711cd620f6bf
title: Troubleshooting iOS App Rejections for Mobile Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_ios_rejections.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_ios_rejections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d660da0061de7afdc06f0acf857dd429ea9029dbe215eedfda052f3f233673b
description: Identify the cause of an iOS app rejection during Mobile Publisher onboarding or Apple App Review. Use the resolution for your rejection to determine what to update before requesting another review.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Troubleshooting iOS App Rejections for Mobile Publisher

Identify the cause of an iOS app rejection during Mobile Publisher onboarding or Apple App Review. Use the resolution for your rejection to determine what to update before requesting another review.

## Find and Respond to an Apple App Review Rejection

Log in to App Store Connect and click your app. In the left menu, select App Review. A red icon appears next to it when there's a rejection.

To respond, scroll to the bottom of the review and click **Reply to Apple Reviewer**. Before you reply, read the next steps for your specific rejection so your response is clear and complete.

Some rejection fixes don't require a new submission from the Mobile Publisher Setup UI. For the fixes specified as such in this topic, go to the App Store Connect **Distribution** tab, select your app, and select **Add for Review**. If you're not sure whether your fix needs a new submission, contact Salesforce Customer Support.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note This topic covers a limited number of the most typical Apple rejections that Mobile Publisher helps customers resolve. If your specific rejection or scenario isn't shown, visit the [Apple App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/).

## Mobile Publisher Onboarding Issues

Distribution Details are Incorrect

Mobile Publisher found incorrect details in your Distribution information. [Review the help documentation steps](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_ios_dev_team.htm&type=5&language=en_US) and confirm that you copied the details exactly from App Store Connect. Then resubmit with the correct Apple Distribution Details: Entity Name, Authorization Key Issuer ID, and Apple p8 file.

You can download the p8 file only once. If you can't find it, create a new Apple API Key (Team key only). For help, contact Salesforce Customer Support.

Customer's Apple Developer Account is a Personal Account

Mobile Publisher requires an organization Apple Developer account. Confirm your account type under Membership, enroll as an organization if needed, and invite our Developer ID as the App Manager role.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note For Fully Managed and Binary Upload customers, provide access to Certificates, Identifiers, and Profiles.

No Apple Certificates Available

You don't have any available iOS Distribution Signing Certificates. Apple allows a maximum of three certificates. Mobile Publisher needs a certificate to build and distribute your iOS app. See the [current certificate list](https://developer.apple.com/account/certificates/list). Make an iOS Distribution certificate available and you can also share that with other internal apps if needed.

To view your signing certificates, log in to your Apple Developer account and select **Certificates, Identifiers and Profiles**, then **Certificates**. Select the option to add a certificate. If no iOS Distribution certificates are available, free up one for Mobile Publisher and notify Salesforce Customer Support through a support case.

Mobile Publisher requires at least one available Distribution Signing Certificate. See [Set Up Delegated Public Distribution for iOS](https://help.salesforce.com/articleView?id=branded_apps_distribution_delegated_public_ios.htm&language=en_US) for more information.

Missing or Incorrect App Store Connect or Developer Account Access

The developer ID is missing from your Apple Developer account, or Salesforce can no longer access your app in App Store Connect. Re-invite the developer ID as App Manager with Certificates, Identifiers, and Profiles access. Contact Salesforce Customer Support for help. See [Invite Salesforce to Your App Store Connect Account](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_ios_invite_sfdc.htm&type=5&language=en_US) for more information.

Apple Follow-Up Questions on Business Use Case

During your app review, Apple requested more details about your business model, users, and how the app is being used. These answers determine if your app should be public. Reply with your answers to Apple from the bottom of the review page. Apple reviews the responses and responds as needed.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important If the answers don't reflect a broad enough audience (for example, thousands of users) or the app is intended for specific users, then Apple generally rejects the app with a 3.2 Business Rejection.

See [Unlisted Option for iOS App Distribution](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_distribution_delegated_unlisted.htm&type=5&language=en_US) for next steps. Contact Salesforce Customer Support for more help.

Declare Regulated Medical Devices to Apple

Starting in early 2027, Apple requires a regulated medical device declaration for apps distributed in the United States, United Kingdom, or European Economic Area (EEA).

In App Store Connect, open **App Information**, declare your status, and add documentation if regulated. Contact Salesforce Customer Support when completed.

## Apple App Review Rejections

2.1 App Completeness

Confirm that your credentials are correct for the production or sandbox instance that the reviewer is testing and that the instructions are clear. See here for switching to sandbox instructions.

For new apps, enter the correct login details on the [Test Flight tab (Test Information)](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_ios_user_cred.htm&type=5&language=en_US). Mobile Publisher copies them to the Distribution tab for final review. If the login details change, update them in the App Review Information section on the Distribution tab, and check that the instructions are correct.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note Sometimes sandbox refreshes change URLs. Verify your credentials.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important Don't use multi-factor authentication (MFA) for the test user for review purposes. Create a special review user profile if needed.

Apple can also reject your app because the description doesn't explain the app's features and functionality. Update the description in the Mobile Publisher Setup UI and resubmit.

Apple may also reject the app during review and request supplemental details, such as a video demonstrating the login and account deletion flow, along with additional examples of app usage and audience scenarios.

Please provide these details directly to Apple in your reply to the review. Once you've responded, you can resubmit the app for review.

2.3 Accurate Metadata

Inaccurate metadata entries should already be flagged by Mobile Publisher, before being reviewed by Apple. Make sure that your app metadata, including privacy information, app description, screenshots (shown with the app in use), and previews, accurately reflect the app's experience and most recent version. Fully Managed customers must update through a new submission and Mobile Publisher would have rejected the previous submission. Binary Upload and Binary Handoff customers can manage the store directly and resubmit back to Apple.

2.3.10 Third-Party Info

Apple rejected your app for references to Google Play or other third-party platforms in the app or metadata. Remove them from the description, screenshots, on any pages on your site and previews, and then add the app for review from the **Distribution** tab.

2.3.3 Screenshots

Make sure screenshots show the app in use, title art, login page, or splash screen images. Screenshots can include text and image overlays. They can also show extended functionality on devices, such as the Apple Pencil, and device functionality, such as the app's navigation bar. Fully Managed customers must update through a new submission. Binary Upload and Binary Handoff customers can manage the store directly and resubmit back to Apple.

3.1.1 In-App Purchases

Mobile Publisher doesn't support in-app purchases. If you do must handle purchases of any kind, users should be directed to account management outside the app.

3.2 Other Business Model Issues

If the app doesn't have a broad enough target audience, Apple rejects the app for public distribution. See [Unlisted Option for iOS App Distribution](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_distribution_delegated_unlisted.htm&language=en_US&type=5) for alternatives.

4.2 Minimum Functionality

Reviewers look for differentiation and more native functionality between the app and the mobile web. See [Enable Biometric ID App Unlock for iOS and Android Distribution](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_biometric_id_ios_android.htm&type=5&language=en_US), [Sign in with Apple Distribution](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_apple_sign_in.htm&language=en_US&type=5), and [Set Up the Navigation Tab Bar Distribution](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_mobile_tab_bar_commun.htm&language=en_US&type=5).

**4.2.6 - App Generation Services and 4.3 - Spam**

Apple requires apps to meet App Store guidelines that prevent spam submissions. Your app may appear to match one or more of the following categories:

- Apps created from a commercialized template or app generation service (this doesn't apply to Mobile Publisher)
- Apps that duplicate content or functionality already on the App Store (see guidelines 4.3(a) and 4.3(b))

Answer all of Apple's questions in full.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note All Mobile Publisher apps share the same codebase, SDK, and third-party frameworks and libraries, and remain compliant with Apple Guidelines 4.2.6 and 4.3.

4.8 Design - Sign-in with Apple

Apple rejects the app if it offers third-party login but not the Apple-equivalent required Apple Sign-in. Revise your app to offer Sign-in with Apple for account authentication. You can then add the app back for re-review.

5.1.1 (v) Account Deletion Option Required

Apple requires apps with account creation to offer account deletion. Add an in-app menu option or footer link for users to initiate data deletion. Don't use terms such as temporary or account deactivation. Be specific and use terms such as account removal, or delete my account and data. After you add an account deletion option, add the app back from review with Apple. See [Allow Experience Cloud App Users to Initiate Deletion of Their Data](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_account_deactivate.htm&type=5&language=en_US) for more information.

5.1.2 Data Use and Sharing

Your app may not use App Tracking Transparency (ATT), or the Data Privacy answers in the Apple App Store are set up incorrectly. Tracking means linking user or device data from your app with data from other apps, websites, or offline sources, to target ads, measure ads, or share with data brokers.

If your app shares data with third-parties, update the iOS app submission with User Tracking permission enabled in the Mobile Publisher Setup UI and resubmit. Make sure that you provide a clear purpose and description for tracking user activity.

Here are some examples of incorrect data use and sharing configuration:

- App continues to track when the user selects 'no' on the ATT prompt
- Apple found tracking cookies collected after a user selected Ask App Not to Track or in addition to the permission prompt

Also, the customer may need to update privacy responses to show tracking if data is being shared with a third party.

If the App Tracking permission in Mobile Publisher Setup UI has been enabled but your App Privacy answers don't show tracking, Apple rejects the app. In **App Store Connect** | **App Privacy**, edit **Data Types**, and select all data types you track. Then, Publish. After making the changes, add the app back from review with Apple.

## Other Potential Apple Rejections

Tracking Permission Conflict

The OAuth prompt is part of the authentication flow for all Salesforce mobile apps.

Apple can mistake the Salesforce OAuth **Allow Access** prompt for tracking. The OAuth grants API permissions but the app, by default, doesn't track users. Simply respond to Apple with this information and request a re-review. For Fully Managed customers, Mobile Publisher responds on your behalf. If you do respond to Apple and want to proceed, you may add the app back for review on the **Distribution** tab. Contact Salesforce Customer Support if needed.

App Rejection for Near Field Communication (NFC) Functionality

Apple may inquire about the NFC app permission and its intended use. Mobile Publisher apps include the NFC permission by default but don't actually use NFC functionality. Respond back to Apple with this information and request a re-review. Contact Salesforce Customer Support with questions.

- **[App Privacy Data Types for Mobile Publisher for Experience Cloud Apps](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_ios_privacy.htm&release=264.0.0&type=5)**  
    Apple requires the account holder or admin to answer app privacy questions for each app they publish. Use this data-type reference to inform the answers you give Apple for apps built on the Mobile Publisher for Experience Cloud app, which collects a limited set of data by default.