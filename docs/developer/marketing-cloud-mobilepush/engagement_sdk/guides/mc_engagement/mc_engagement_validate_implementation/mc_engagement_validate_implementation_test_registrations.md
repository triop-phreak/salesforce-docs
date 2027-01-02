---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 758cb40a05dd0a1fbc10f8aa89bcb8995bdd1c9c6e0cb3c11d0aebeaf67467a8
title: Test and Validate Registrations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_validate_implementation/mc_engagement_validate_implementation_test_registrations.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_validate_implementation_test_registrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ba7321b56aa3a1845ffa0327a69300abf499d1c379d2ecaf8df9e11318e744e
products:
  - Marketing Cloud Engagement
---
# Test and Validate Registrations

After you implement the SDK in your app, test and validate contact registrations.

For testing purposes, set a contact key, such as your email address, in your app. By setting a contact key, you can quickly locate and target a test push notification to a test device. Next, build and run your app on your connected device. Finally, review the results of the test registration.

Complete these steps to confirm that data is being processed.

**note:** It can take up to five minutes for Marketing Cloud Engagement to process and display the registration.

1. In Marketing Cloud Engagement, go to **Audience Builder** > **Contact Builder**.
2. On the **All Contacts** tab, in the navigation panel, select **MobilePush**.
3. Search for the contact key or device ID of your test user.
4. Select the contact.
5. On the **Membership** tab, review the opt-in status for the contact’s device.
6. On the **Attributes** tab, in the **MobilePush Data** section, confirm that the **Device ID** is correct. Also, make sure that the expected device token in the **System Token** field is registered and that the **Status** is `Active`.

   A registered device token is required for delivering push notifications.

If you can’t find the registration data or the registration data isn’t what you expected, see [Troubleshoot Your Push Implementation](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_troubleshooting/mc_engagement_troubleshooting_push.md).
