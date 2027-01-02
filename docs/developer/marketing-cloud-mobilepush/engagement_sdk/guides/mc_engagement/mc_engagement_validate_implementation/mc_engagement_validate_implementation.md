---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbf33c6db2ff1bde131b853d92369ac1b866ce84ac9c803d376b91cad98bafae
title: Test and Validate Your Implementation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_validate_implementation/mc_engagement_validate_implementation.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_validate_implementation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be428fac6e045c8fe01e543265913ce3742af1f62864a9ccda03de83acc36bbd
products:
  - Marketing Cloud Engagement
---
# Test and Validate Your Implementation

After you integrate the Engagement SDK with your app, test and validate your implementation to make sure that everything works correctly. Testing helps you identify and resolve issues before you deploy your app to production.

## Validation Workflow

Follow this workflow to validate your implementation:

1. **Test contact registrations** - Verify that devices register correctly with Marketing Cloud Engagement and that contact data is being captured and processed.

2. **Test push notifications** - Send test push notifications to confirm that your app can receive and display notifications correctly.

3. **Test analytics** - Verify that your app sends analytics data back to Marketing Cloud Engagement when users interact with notifications.

## Test Contact Registrations

Validate that your implementation correctly registers devices and contacts with Marketing Cloud Engagement. This includes:

- Device ID registration
- Contact key association
- Opt-in status
- Device token registration
- Contact attributes

For more information, see [Test and Validate Registrations](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_validate_implementation_test_registrations.md).

## Test Push Notifications and Analytics

Test that your app can receive push notifications and send analytics data back to Marketing Cloud Engagement. This includes:

- Sending test push notifications
- Receiving notifications on your device
- Opening and interacting with notifications
- Verifying analytics data in Marketing Cloud Engagement

For more information, see [Test and Validate Basic Push Implementation](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_validate_implementation_test_push.md).
