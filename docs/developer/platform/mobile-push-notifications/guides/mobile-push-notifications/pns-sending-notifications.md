---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89918e8c2eeb300237484402c8a67d3322cc7908763210e5c7b7f0212cff3d98
title: Sending Mobile Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-sending-notifications.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-sending-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb18ba4d384014ee53ff1ed5fe4334efd404b437845e49465bf8f7a50ab93c2d
products:
  - Mobile App
---

# Sending Mobile Notifications

To send mobile notifications, Salesforce offers several options: Apex, REST API, and, in some cases, declarative feature-based tools. The type of notification, the delivery channel, and your skill comfort levels guide your choice.

Send Apex push notifications with the `Messaging.PushNotification` methods in Apex triggers, or through the `PushNotifications` API.

You can send custom notifications through the `customNotificationAction` API, [Process Builder](https://help.salesforce.com/articleView?id=notif_builder_custom_process.htm), or [Flow](https://help.salesforce.com/articleView?id=flow_ref_elements_actions_sendcustomnotification.htm).

## See Also

- [Send Mobile Push Notifications](https://help.salesforce.com/articleView?id=connected_app_mobile_push_notifications.htm)
- [Considerations for Notification Builder](https://help.salesforce.com/articleView?id=notif_builder_considerations.htm)
- [Send Custom Notifications with Notification Builder Platform](https://help.salesforce.com/articleView?id=connected_app_notifications_custom.htm)
- [Other Ways to Send a Custom Notification](https://help.salesforce.com/articleView?id=notif_builder_custom_other.htm)

- **[Using Apex Triggers to Send Push Notifications](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-apex-trigger.md)**


    An Apex trigger creates new notifications and sends them to a specified external client app.

- **[Custom Notification Actions](https://developer.salesforce.com/docs/api-action/guides/api-action/objects/actions-obj-custom-notification.md)**


    Send custom notifications to recipients via desktop or mobile channels.
