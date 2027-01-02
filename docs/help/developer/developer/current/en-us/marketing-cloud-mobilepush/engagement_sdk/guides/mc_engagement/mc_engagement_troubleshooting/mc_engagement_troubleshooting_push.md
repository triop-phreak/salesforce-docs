---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42449cf826039940955b103133d5340c14569260c7e14ead16e07e05cafbb931
title: Troubleshoot Your Push Implementation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_push.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_push.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a19165945eebee629b94e83ff8adae6b5c65ce6bf2f50e14820cec6ab7fb747
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Your Push Implementation

Diagnose issues with push notification delivery, display, and analytics reporting in the Salesforce Engagement SDK.

Before you troubleshoot these scenarios, review the basic troubleshooting information for [Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android.md) and [iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios.md) apps to rule out any fundamental implementation issues.

## Troubleshooting Checklist

While troubleshooting, consider these questions when testing and validating push notifications:

- Is the device registered in Marketing Cloud Next or Marketing Cloud Engagement with a valid device token?
- Is the device opted-in to receive push notifications?
- If you use the SDK with Marketing Cloud Engagement, is the contact or device in the refreshed audience list or data extension that you sent the message to?
- If you use the SDK with Marketing Cloud Next, is the contact and their corresponding device in the segment that you sent the message to?
- Does Marketing Cloud show that the send job is complete?

If you answered Yes to all of these questions, but the device didn't receive the notification, there's likely an issue with the implementation. If you answered No to all of these questions, your implementation probably has an issue with registration or setting up your audience. In either case, review these troubleshooting steps to identify and resolve the issue.

## Contacts Aren’t Receiving Push Notifications

Contacts fail to receive push notifications for several reasons:

- The contact is associated with an invalid device token
- The contact is opted out for one of these reasons:
  - Invalid or malformed registrations
  - Feedback from the push notification service (Apple or Google)
  - Mismatched credentials (Sender ID, p12 Certificate, or p8 Auth Key)
  - Contact opted out on the device
- The contact wasn’t in the audience list, data extension, or segment for the push notification

### Review Invalid Device Tokens

The process of retrieving device tokens varies across platforms. For iOS, the app retrieves the device token and then forwards it to the SDK. For Android, the SDK typically manages the retrieval and registration of the device token automatically on behalf of the app. For more information, refer to steps 1–3 in this diagram.

![Push Notification Sequence of Events](https://developer.salesforce.com/media/overview/Mkting_MobilePush_SequenceDiag_PushNotification_041124_zh.png '{"class": "image-lg"}')

Some Android implementations interfere with the process of retrieving the device token, which requires the app to forward the device token to the SDK, similar to iOS. In this situation, make sure that the app forwards an unmodified token to the SDK. Altering the device token risks creating a malformed, invalid, or delayed device token. In some cases, the app can fail to forward the device token to the SDK and Marketing Cloud entirely.

First, review the registration and the device token by the SDK by following the [steps to troubleshoot registrations](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_initialization_registration.md). Next, review the logs and the SDK state output.

To review the device token and other details stored in Marketing Cloud Engagement, follow these steps.

1. In Audience Builder, go to **Contact Builder** > **All Contacts** > **MobilePush**.
2. Search for and select the contact key or device ID for the user that you’re troubleshooting.
   ![The All Contacts page in Audience Builder showing a filled in search box and a contact that matches the search.](https://developer.salesforce.com/media/troubleshooting/select-contact-key-from-all-contacts.png)
3. On the **Attributes** tab for the contact, in the **MobilePush Data** section, review the details for the contact.

   Confirm that the device token, which is labeled **System Token** in the UI, is well-formed and that the **Status** is active.
   ![The MobilePush Data section of the Attributes tab for a contact, showing the contact details.](https://developer.salesforce.com/media/troubleshooting/review-mobilepush-channel-details.png)

### Review Contact Opt-Out Status

Make sure that the contact isn’t opted out because of an invalid registration. Confirm that the SDK is initialized and is configured to register a valid device token. Verify that the value of the `push_Enabled` field is `true`. If either of these values is missing from the registration payload, Marketing Cloud sets the contact as opted out.

Review the registration and the device token by following the [steps to troubleshoot registrations](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_initialization_registration.md). Next, review the logs and the SDK state output.

To review opted out information in Marketing Cloud Engagement, follow these steps.

1. In Audience Builder, go to **Contact Builder** > **All Contacts**.
2. Select the **Mobile** channel.
3. Search for and select the contact key or device ID for the user that you’re troubleshooting.
4. On the **Membership** tab, review the contact’s opt-out information. If the status is Not Opted In, the contact has opted not to receive push notifications.
   ![The Membership tab for a contact, showing the contact's opt status.](https://developer.salesforce.com/media/troubleshooting/review-contact-opt-out-information.png)

### Review Contact Opt-Out Reason

Every time Marketing Cloud sends a push notification to the push notification service, it receives feedback on whether the send succeeded or failed.

Some failure states are due to invalid or malformed tokens. The causes of this issue are noted under [Review Invalid Device Tokens](#review-invalid-device-tokens).

Other failure states occur when the contact opts out of receiving push notifications. In this case, Marketing Cloud reacts to the feedback from the push notification service by updating the contact record to opt that contact out.

To review the time and reason that a user was opted out in Marketing Cloud Engagement, follow these steps.

1. In Audience Builder, go to **Contact Builder** > **All Contacts**.
2. Select the **Mobile** channel.
3. On the **MobilePush** tab, search for and select the contact key or device ID for the user that you’re troubleshooting.
4. On the **Membership** tab, review the opt-out information.

The push notification services give feedback on a best effort basis. The services don’t always inform Marketing Cloud immediately after a contact opts out. For example, aggressive testing scenarios can cause delays with the push notification service. As a result, the service might not give accurate opt-out feedback for several send attempts.

### Review Mismatched Credentials

Check whether your Android and iOS credentials, server key, and `.p8` authentication key that you uploaded in Marketing Cloud are correct. Mismatched credentials cause your sends to fail. To ensure that your credentials are uploaded correctly, see _Salesforce Help_: [Add Provisioning Info to Your App](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_provisioning_info.htm).

## Contact Not in the Push Notification Audience or Data Extension

To send a message, Engagement requires a contact key. For MobilePush, Engagement uses the contact key to look up the corresponding device information for that audience, and then sends the message to their device or devices.

Before sending a test push notification, verify that the filtered list, filtered data extension, or standard data extension contains the correct contact keys for the recipients. To ensure that the contact keys are correct, refresh your audience before you send.

1. In Engagement, navigate to **Mobile Studio** > **MobilePush** > **Overview** tab.
2. Create a message.
3. On the **Select Audience** step, select the list.
4. Select **Auto-refresh before send** before clicking **Next**.
5. Finish creating your test message and send.

Depending on the automations set up within your account, added or modified audience records may not automatically be reflected in the filtered lists or filtered data extensions that you’re trying to send with. To ensure the contact key record is populated in the list or data extension you’re testing with, refresh the filtered list or filtered data extension. Standard data extensions don’t require a refresh.

## Push Messages Received But Not Displayed

Ensure that you correctly configure any overrides or customizations to push notification handling, such as supporting rich image notifications or saving notifications locally in the app or inbox. Review information about customized notifications in the platform-specific push notification guides for [Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_android.md) and [iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_ios.md).

Silent push notifications are notifications that your app receives in the background. They’re designed for processing without displaying on the device. To enable your app to handle silent push notifications, use the [`SilentPushListener`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.push/-push-message-manager/-silent-push-listener/index.html) method in Android. For iOS, see [Silent Push Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_silent_push.md).

## Open or Engagement Analytics Don’t Appear in Engagement

After a contact opens a notification on the device, the SDK records the analytic event. The SDK submits analytics to Engagement after the application goes into the background or comes into the foreground. If a user forces the app to close, the analytic event is stored and submitted to Engagement after the next app open. It can take up to five minutes for Engagement servers to process and make the analytics available.

The three most common reasons for why engagement analytics don’t show up in Engagement are tied to initialization of the SDK.

- Failed or delayed initialization can lead to delayed, duplicate, or missing analytics data. Make sure that the SDK initializes successfully in your app.
- The SDK records and submits analytic events only if `etanalytics` is configured. As part of initialization, ensure that the builder is configured with `etanalytics` enabled.
- Android requires a callback for analytics.

If you use push SDKs from multiple providers in your app, see the [Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_troubleshooting/mc_engagement_troubleshooting_android_multiple_push_sdks.md) and [iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_multiple_sdks.md) troubleshooting guides.
