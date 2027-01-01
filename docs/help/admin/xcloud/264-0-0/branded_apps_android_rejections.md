---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea6cc7ce2bc7200c7fb98d4a3d53e1c7525adbc3f3130b7eb1e2edd0ede39129
title: Troubleshooting Android App Rejections for Mobile Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_android_rejections.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_android_rejections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7de65ed6a1fb2ab12b78c5089b15c471dd454c182047d08e1f531429b62a53cc
description: Identify the cause of an Android app rejection during Mobile Publisher onboarding or Google Play review. Use the resolution for your rejection to determine what to update before you request another review.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Troubleshooting Android App Rejections for Mobile Publisher

Identify the cause of an Android app rejection during Mobile Publisher onboarding or Google Play review. Use the resolution for your rejection to determine what to update before you request another review.

## Find and Respond to a Google Play Rejection

Log in to the Google Play Console (GPC) and click your app. In the left menu, select **Publishing overview**. Check the status of your latest release track, such as Production, Open Testing, or Closed Testing. If the status says Rejected, or if there's a policy violation noted, look for a **View details** or info link next to the status to read the review notes.

If the rejection is a policy violation, go to **Monitor and improve** | **Policy and programs** | **Policy status**. You see a list of active issues. Click the relevant violation to view the details about what caused the rejection.

From either the policy violation or the rejection **View details** link, review the details and match them with a known rejection or policy violation in this topic. If you can't find a match, contact Salesforce Customer Support to discuss it further.

After you review the next steps for your rejection and handle it, you can add the app back for review if your fix doesn't require a new submission from Mobile Publisher. If you're unsure, contact Salesforce Customer Support.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note If this topic doesn't show your specific rejection or scenario, visit: [Google Play Developer Program Policies](https://support.google.com/googleplay/android-developer/answer/9859455).

## Mobile Publisher Onboarding Issues

Complete Your App Content Declarations

Google Play requires all [App Content declarations](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_app_content.htm&type=5&language=en_US) before Mobile Publisher uploads your build. Complete each item on the **Needs attention** tab. In GPC, go to **Monitor and improve** | **Policy and programs** | **App content**.

Complete the Data Safety Questions

Complete the Data Safety section for production approval. List and describe all the device permissions that your app requests from users. These permissions must align with the permissions you selected in Mobile Publisher. [Publish your app's privacy policy](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_privacy_policy.htm&type=5&language=en_US) to a publicly available URL that contains your app's name, and make sure that links to your privacy policy are easy to find within your app.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important Complete the Data Safety questions accurately. Pay close attention to location and data collection. Google rejects the app if the declaration doesn't match the binary scan during the initial upload to the store. See [Google Data Safety for Mobile Publisher Apps for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_google_data_safety.htm&release=264.0.0&type=5 "Before you publish an Experience Cloud mobile app on Google Play, complete the Data Safety questionnaire in the Google Play Console. Use this data-collection reference to inform your answers.").

App Removed from Your Google Play Account

The Salesforce developer ID was removed from your Google Play Console account, so Salesforce can't update your Android app. [Re-invite the developer ID](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_grant_perm_a.htm&language=en_US&type=5) shown in Mobile Publisher. Let Salesforce Customer Support know if the removal wasn't intended.

Google's Terms and Conditions Not Accepted

You must accept Google's terms before Salesforce can deliver your Android app. In Google Play Console, open the placeholder app, go to **Test and release** | **Testing** | **Internal app sharing**, click **Review Terms**, and accept. Contact Salesforce Customer Support after you complete this action.

Complete the Financial Features Declaration

Google requires your [Financial Features declaration](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_app_content.htm&type=5&language=en_US) before your Android submission can continue. In GPC, go to **Monitor and improve** | **Policy and programs** | **App content**, find **Financial Features** under **Needs attention**, and click **Start Declaration**. Contact Salesforce Customer Support when you complete this action.

Complete or Update Your Advertising ID Category

The Advertising ID category is for users who advertise in their apps. The Government ID category is for local, city, state, and national government users. In GPC, go to **Monitor and improve** | **Policy and programs** | **App content**, find **Advertising ID** under **Needs attention**, and make the necessary changes. For apps in the Advertising ID and Government categories, answer the related questions. If your apps aren't in the Advertising ID or Government ID categories, [follow the guidelines and answer no to the questions](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_app_content.htm&type=5&language=en_US).

Complete the Child Safety Declaration

Google requires your Child Safety declaration before your Android submission can continue. In Play Console, go to **Monitor and improve** | **Policy and programs** | **App content**, find **Child Safety** under **Needs attention**, and click **Start Declaration**. Contact Salesforce Customer Support after you complete this action.

Submitted a Personal Account

Mobile Publisher doesn't support Android apps submitted through a personal Google Play developer account for Fully Managed customers, and it's not recommended for Binary Upload or Binary Handoff customers. [Mobile Publisher would have already rejected your submission so that you can switch to an Organization account](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en-GB). Resubmit the app with the updated Distribution information in the Setup UI (Fully Managed and Binary Upload).

## Google Play Review Rejections

Impersonation Policy

Google rejects apps if the store listing content uses words, images, or videos that you don't have permission to use. Fix the flagged assets and resubmit for review, or appeal in Play Console. Appeal responses can take up to 7 days. Contact Salesforce Customer Support when you complete this action or if you need more help.

Broken Functionality Policy

Google rejected your Android app because it crashed, froze, or failed to load during review. Review Android vitals in the Play Console, fix the issues, and reply so that Salesforce can resubmit. Contact Salesforce Customer Support if you need help diagnosing the cause.

Verify Your Organization's Website

[Google requires you to verify ownership of your organization's website before Salesforce can proceed.](https://support.google.com/googleplay/android-developer/answer/15574489?hl=en) In Google Play Console, click **Finish setting up your developer account** on the home page and follow the steps. Contact Salesforce Customer Support when you complete this action.

Privacy Policy Not Completed (Binary Upload)

Salesforce can't upload your [build because the Privacy Policy declaration is missing or incomplete](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_privacy_policy_android.htm&type=5&language=en_US). In Play Console, go to **Monitor and improve** | **Policy and programs** | **App content** and complete it under **Needs attention**. Contact Salesforce Customer Support when you complete this action.

Google Play API Permissions Issues

First, [confirm that the API is enabled](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_dev_ser_key_a.htm&type=5&language=en_US). [Then review the permissions.](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_grant_perm_a.htm&type=5&language=en_US) In Play Console, go to **Users and permissions** and confirm that the Mobile Publisher service account is listed with these app permissions: view app information, manage production releases, and manage testing track releases. Re-invite the user if needed. Contact Salesforce Customer Support when you complete this action.

Service Account Key Mismatch

[The Service Account private key on your submission doesn't match the account for your app, so Salesforce rejected it.](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_dev_ser_key_a.htm&type=5&language=en_US) Resubmit with the correct JSON key from your Service Account setup. Contact Salesforce Customer Support when you complete this action.

Beta Tester Requirement

Google only accepts Gmail or G-Suite addresses for beta testers. If you were rejected for this reason, update the beta tester list in the Mobile Publisher Setup UI and resubmit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note The list is created in the **Testers** tab under an app's Closed testing (Alpha) track and is identified with the Store ID in the Mobile Publisher Setup UI. For Fully Managed customers, the Setup UI list is how beta users are identified. You can create more lists for each app's testing track.

Login Access Credentials Required

Access or Sign-in Access is managed as part of the App Content declarations. Google has a mandatory requirement for test user credentials, which you must submit. Salesforce recommends that you use the sandbox for testing.

- **[Google Data Safety for Mobile Publisher Apps for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_google_data_safety.htm&release=264.0.0&type=5)**  
    Before you publish an Experience Cloud mobile app on Google Play, complete the Data Safety questionnaire in the Google Play Console. Use this data-collection reference to inform your answers.