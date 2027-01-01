---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76f6b38358ceafda10cdc6171c9785e12fa6089a533de5e678ca9de4cfff9312
title: Ways to Send a Slack Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/notif_builder_send_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.notif_builder_send_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22022fe2a660bc6599c2f973b48385ef849c14baa82f00af3bf662ba15f004c0
description: Use a flow in Flow Builder to configure how your Slack notification is sent using clicks, not code. But if your business needs are more complex, you can use the invocable action API to send your notification.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Ways to Send a Slack Notification

Use a flow in Flow Builder to configure how your Slack notification is sent using clicks, not code. But if your business needs are more complex, you can use the invocable action API to send your notification.

## Flow Builder

[Flow Core Action: Send Notification](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendnotification.htm&type=5&language=en_US): After you create your custom Slack notification, your notification is available in Flow Builder as a Send Notification action. For example, if you created a custom Slack notification named My Opportunity Notification, look for the My Opportunity Notification action in the Notifications category.

Select your custom notification as an Action in the flow, then configure the recipients and record associated with your notification.

If you’re new to creating flows, learn more in [Flow help](https://help.salesforce.com/s/articleView?id=platform.flow_ref.htm&type=5&language=en_US).

## API

- [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customnotificationtype.htm)
- [Tooling](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_customnotificationtype.htm)
- [Lightning Platform REST and SOAP](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_customnotificationtype.htm)

[sendNotification Invocable Action](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_obj_send_notification.htm): Use the sendNotification invocable action to send your custom Slack notification. Each Send Notification action corresponds to a supported notification. For example, if you created a custom Slack notification named My Opportunity Notification, you can send this notification using the sendNotification/my\_opportunity\_notification action.