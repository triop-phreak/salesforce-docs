---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21734cc1f6c4b51e40a85657f5f84e3d0f77e3a5b29619a76ec121c9440f9679
title: Email Notifications for Triggers in Error State
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-subscribe-apex-email-notifications.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-apex-email-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 893e93acd4db63e0dfd3bcf0ae45ad6ffa6bd669adaa3afe7b0663ecd16012fc
products:
  - Salesforce Platform
---

# Email Notifications for Triggers in Error State

When an Apex platform event trigger exceeds the maximum number of retries and is in the error state, you’re notified by email. When the trigger subscriber reaches the error state, it disconnects and stops receiving published events.

For more information about the error state and how to resume the trigger, see the Subscription Statessection in [View and Manage an Event’s Subscribers on the Platform Event’s Detail Page](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-get-subscribers-apex.md). We recommend limiting the retries to fewer than nine times to avoid reaching this state. See [Retry Event Triggers with EventBus.RetryableException](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-apex-refire.md).

The email notification is not sent for general unhandled exceptions, such as uncatchable limit exceptions. Unlike Apex object triggers, platform event triggers don’t generate exception emails for unhandled exceptions.

For a platform event trigger in the error state, the notification is sent to the developer specified in the trigger’s Last Modified By field. To also send the email to other users, add them on the Apex Exception Email page in Setup. The recipients specified on the Apex Exception Email page also apply to emails sent for Apex object triggers and classes.

To set up more recipients, from Setup, in the Quick Find box, enter `Apex Exception Email`, and then select **Apex Exception Email**.

The users and email addresses entered apply to all managed packages in the customer's org. You can also configure Apex exception emails using the Tooling API object ApexEmailNotification.

