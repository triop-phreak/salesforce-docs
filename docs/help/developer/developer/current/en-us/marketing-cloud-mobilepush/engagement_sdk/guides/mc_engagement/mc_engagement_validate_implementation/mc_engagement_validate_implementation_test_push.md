---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdcbd70c998bd574538fc84247c2b20465c6a4b88591eb202bb5397aa7e686ae
title: Test and Validate Basic Push Implementation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_validate_implementation/mc_engagement_validate_implementation_test_push.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_validate_implementation_test_push.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4470e47d5f0351f9fd3e7865c73960d622cf642e79ba4a23ff888ae6477c2637
products:
  - Marketing Cloud Engagement
---
# Test and Validate Basic Push Implementation

After you finish implementation, contact registration, and push notification provisioning, test and validate your setup by sending your first push notification through Marketing Cloud Engagement.

## Validate Device Registration and Opt-In Status

To confirm that your device is registered and opted in, complete these steps.

1. Review [Test and Validate Registrations](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_validate_implementation_test_registrations.md).
2. Copy the device ID for later use.

## Send a Push Notification

Use the Marketing Cloud Engagement user interface to send a test push notification. Alternatively, you can [create](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_push?meta=Create%2Ba%2BPush%2BMessage) and [send](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_push?meta=Send%2Ba%2BMessage%2Bto%2Ba%2BList) push notifications by using the REST API for Marketing Cloud Engagement.

To send a test push notification, complete these steps.

1. In Marketing Cloud Engagement, go to **Mobile Studio** > **MobilePush**.
2. Click **Create Message**.
3. On the Create Message page, select the **Outbound** template.
4. Define the properties of the message:
   - For **Message Name**, enter a message name.
   - For **App**, select the app you created during setup.
   - For **Send Method**, select **Schedule**.
   - For **Push Method**, select **Alert**.
5. Click **Next**.
6. For **Audience Type**, select **Contact List**.
7. Click **Create List**.
8. Click **MobilePush Data** and then select **MobilePush Demographics**.
9. Drag the **Device ID** attribute to the canvas.
   ![MobilePush demographics page, with the Device ID attribute dragged onto the canvas. A device ID value is listed in the criteria field.](https://developer.salesforce.com/media/additional-sdk-configuration/add-device-id-attribute-to-canvas.png)
10. In the Device ID attribute field, paste the device ID for your test device.
11. Click **Done**.
12. Click **Save as Filter** and name the contact list.
13. Select the contact list, and then select **Auto-refresh before send**.
14. Click **Next**.
15. Create your test push notification by specifying the **Title** and **Message**.
16. Click **Next**.
17. For **Delivery**, select **Immediately**.
18. Send the message.

To review the progress of your test push notification, go to the **Sends** tab in MobilePush.

![The Sends tab in MobilePush, a test push notification with a status of Completed.](https://developer.salesforce.com/media/additional-sdk-configuration/review-send-status-mobilepush.png)

If the status shows `Completed` but you didn’t receive a push notification, there’s likely an issue with the implementation. For troubleshooting guidance, see [Troubleshoot Push Implementation](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_troubleshooting/mc_engagement_troubleshooting_push.md).

## Review Test Notification and Analytics

After you successfully send a push notification to your test device, test that your implementation is configured to send back analytics.

1. Open and interact with the test push notification on your device.
2. Send the app to the background.
3. On the Engagement Dashboard, go to **Mobile Studio** > **MobilePush**. Wait for about 5 minutes for the data to populate.
4. Select or search the name of the message that you sent.
5. Review analytics and message details.

If you don’t see analytics data, there’s likely an issue with your push implementation. For guidance on identifying and troubleshooting issues with your push implementation, see [Troubleshoot Push Implementation](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_troubleshooting/mc_engagement_troubleshooting_push.md).
