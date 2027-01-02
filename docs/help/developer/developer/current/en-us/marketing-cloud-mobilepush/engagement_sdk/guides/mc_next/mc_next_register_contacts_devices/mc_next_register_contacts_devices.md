---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 615e0b5f6e78fa8245f32540ec444a531548ef7dd0137a6e80de2c6a6ee7e8fb
title: User and Device Registration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_register_contacts_devices/mc_next_register_contacts_devices.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_register_contacts_devices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27d15fe23541d6290dd119d5439b7fc81316e28cdf4ab2128450850f394deda0
products:
  - Marketing Cloud Engagement
---
# User and Device Registration

Before you can send messages to your users, you must register devices and users with Marketing Cloud Next. Registration is the most important step in your entire implementation.

User and device registration is a critical process managed by the SDK, which plays a pivotal role in establishing a reliable framework for communication with your users. By managing this registration, the SDK ensures your application integrates smoothly with all Mobile Messaging features, from targeted messaging to analytics, all designed to enhance user engagement and provide valuable insights into user interactions.

The SDK simplifies the registration process, allowing developers to concentrate on creating engaging user experiences. With the SDK managing the registration, you can ensure effectiveness without getting bogged down in complexity.

## Registration Flow

Registering users and devices with Marketing Cloud Next is shown in steps 3 and 4 of this diagram. Although this diagram is specific to push notifications, these two registration steps are the same for all message types. See [How Mobile App Messaging SDK Works](https://developer.salesforce.com/docs/marketing/before-you-begin/engagement_sdk_guides_before_you_begin_how_works.md).

![Registration Flow Diagram](https://developer.salesforce.com/media/overview/Mkting_MobilePush_SequenceDiag_PushNotification_041124_zh.png)

First, the app initializes the SDK. For push notifications, the SDK negotiates with the Push Notification Service (PNS) for a device token. Then, regardless of the message type, the SDK asynchronously attempts to register and update information, such as the device token, device ID, individual ID, attributes, and push opt-in status, with Marketing Cloud Next.

By default, when a user installs and launches an app for the first time, the SDK immediately submits a registration after a successful SDK initialization. When there’s a change to the Individual record that SDK stores locally, it triggers a registration update. The SDK sends these subsequent registrations to Marketing Cloud Next within one minute of the first change to the locally stored Individual record.

**note:** Registrations are asynchronous. While the SDK can receive a successful `201` response from the server indicating that it received the registration, the response doesn't indicate whether it successfully processed the request.

## Triggers and Throttles

The SDK limits registration requests to one per minute. When your app changes any user record in its dataset, the SDK triggers a registration update. These changes encompass changes to individual IDs, custom attributes or tags, and system-related attributes, including time zone, device locale, and app version.

## Source of Truth for Registration

The SDK is a source of truth for an individual’s device registration. The SDK sends registration data asynchronously in one direction to Marketing Cloud Next. After Marketing Cloud Next receives the SDK’s REST request, it takes a few minutes to fully process the updated registration data.

## Failures

If a registration fails because Marketing Cloud Next is unavailable, the SDK uses a back-off algorithm with increasing retry intervals up to a maximum delay of one day. At that point, the SDK retries daily until registration is successful.
