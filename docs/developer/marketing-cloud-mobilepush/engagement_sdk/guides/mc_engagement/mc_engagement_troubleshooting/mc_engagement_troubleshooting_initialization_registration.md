---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7695d25f7016658d6633ca70d5117b71c7832a823212cbf03e10e5bb35c4aea3
title: Troubleshoot Initialization and Registration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_initialization_registration.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_initialization_registration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5516c363cf929e88f5956daa32f6070e7b06b107347f05b03e8a407568ff2304
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Initialization and Registration

Diagnose issues with Salesforce Engagement SDK initialization and contact or device registration in Marketing Cloud Engagement, including missing devices, duplicate device IDs, and attributes that don't appear. Before you troubleshoot these scenarios, review the basic troubleshooting information for [Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android.md) and [iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios.md) apps to rule out any fundamental implementation issues.

## Contacts and Their Devices Don’t Appear in Marketing Cloud Engagement

Contacts and devices appear in Marketing Cloud Engagement only if your app successfully initializes the SDK. First, ensure the SDK is initialized correctly.

It can take up to five minutes to process and display new device registrations. If your devices or contacts don’t show up after successful SDK initialization, wait at least five minutes and check for the contact key again by doing the following.

1. In Marketing Cloud Engagement, go to **Audience Builder** > **Contact Builder** > **All Contacts**.
2. Select the **MobilePush** channel.
3. Search for and select the contact key or device ID for the user that you’re troubleshooting.
   ![The All Contacts tab in Contact Builder, showing a filled in search box and a contact that matches the search.](https://developer.salesforce.com/media/troubleshooting/select-contact-key-from-all-contacts.png)

You can’t look up a contact if you didn’t set a contact key. When you don’t set a contact key, Marketing Cloud Engagement generates and assigns a corresponding contact key to the contact as a random GUID. To identify the GUID and determine if the device was registered, follow these steps.

1. Go to **Audience Builder** > **Contact Builder** > **All Contacts**.
2. Select the **MobilePush** channel in the left navigation.
3. Search for and select the contact key or device ID for the user that you’re troubleshooting.

Talk to your marketer about revising your [contact key strategy](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_determine_key_strategy.md).

## Contacts Have Multiple Device IDs

A device ID is analogous to an instance of an app installation. When a contact installs your app, the SDK creates a corresponding device ID for a contact in these scenarios:

- If the contact purchases a new mobile device and installs your app.
- If the contact deletes the app and then later reinstalls your app.
- If the contact does a factory-reset of the device and then reinstalls the app.

You can’t delete additional device IDs. There’s also no age-decay criteria to automatically delete less-active devices. However, you can review the device IDs associated with a contact by doing the following.

1. In Engagement, navigate to **Audience Builder** > **Contact Builder** and click the **All Contacts** tab.
2. Select the **MobilePush** channel in the left navigation.
3. Search for and select the contact key or device ID for the user that you’re troubleshooting.
4. On the contact’s **Attributes** tab, locate the MobilePush section.
5. Review the MobilePush channel details for the contact, including device IDs.
   ![The MobilePush Data section of the Attributes tab for a contact, showing the contact details, which include the system token.](https://developer.salesforce.com/media/troubleshooting/review-mobilepush-channel-details.png)

## Old Device IDs are Still Opted In

Engagement determines whether a device is eligible to receive push notifications in these ways.

- User Engagement: When a user launches the app, the app can send registration data to your Marketing Cloud Engagement account, even if the device is opted out of receiving push notifications. This scenario is represented in step 3 of this diagram. Older devices can remain inactive for months or even years, and therefore unable to communicate with Marketing Cloud Engagement. In this scenario, older device IDs can remain opted in and persist in your account.

- Push Notification Service (PNS): The PNS notifies Marketing Cloud Engagement that the device can’t receive notifications. After it receives this notification, Marketing Cloud Engagement waits to receive confirmation of a device’s eligibility to receive push notifications. After receiving this confirmation, Marketing Cloud Engagement waits until it’s explicitly instructed by the PNS that a device has opted out, or until there are three consecutive delivery failures from the PNS, and then opts the device out from future push notifications. This scenario is illustrated in step 6b of the operational diagram for the SDK.

![How the Engagement SDK works](https://developer.salesforce.com/media/overview/Mkting_MobilePush_SequenceDiag_PushNotification_041124_zh.png)

## Contacts Without Device IDs

For information about resolving common causes of contact dissociation, see [Contact Dissociation](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_contact_dissociation.md). You can also [delete dissociated contacts](https://help.salesforce.com/articleView?id=000313920&type=1) from your account.

## Contact Keys Use Random GUIDs

If your app doesn’t set the contact key in the device registration, Marketing Cloud Engagement automatically generates and assigns a random GUID to represent that contact. See [Set the Contact Key](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_set_contact_key.md).

## Attributes Aren’t Registered or Don’t Appear in Marketing Cloud

There are several reasons why attributes don’t appear in Marketing Cloud. To troubleshoot this issue, first make sure that the SDK is fully initialized before it makes registration calls or method updates. If a device attempts to make one of these updates, the requests fail. Add logging to your [Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android_push_messages_not_displayed.md) or [iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_push_display_log_check.md), and then review the logs for errors.

Attributes can also be cleared using the SDK’s `clear` method. If you use the `clear` method, the registration call updates to reflect the cleared state. This update means that the SDK doesn’t send any attributes to Marketing Cloud. Make sure that your code doesn’t clear any attributes that were previously set. You can also use the `getSdkState()` convenience method to view the output from the SDK’s current state.

Finally, make sure that the attributes that you send to Marketing Cloud exist in Contact Builder. In Contact Builder, go to **Data Designer** > **MobilePush Data**. Select and review the attributes that are associated with the Demographics table. Make sure that the attributes you send to the SDK exactly match the attributes in Contact Builder.
