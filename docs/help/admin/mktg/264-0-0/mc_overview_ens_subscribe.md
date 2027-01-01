---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eba9ca60949279a6a4afdc2abb8e5026786160103b1813191d9c3e0b3774ecb
title: Create a Subscription for Event Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_ens_subscribe.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_ens_subscribe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f54c87db358062fd8acc0f546b9fd9c919f5b83e331600a443121f24497b7d69
description: Follow these steps to create a subscription for event notifications in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Subscription for Event Notifications

Follow these steps to create a subscription for event notifications in Marketing Cloud Engagement.

1. In the Setup page, click **Event Notification** and select **Subscriptions**.
2. Click **Subscribe New**.
3. Enter a name for the subscription.
4. Select the callback and event for your subscription. You can select more than one event for your subscription.
5. Enter any attributes and values used to filter results for the subscription. The subscription returns only events where an attribute matches the specified value. For example, enter **definitionKey** and a value to return events only with that key.
6. Click **Subscribe**.

#### See Also

- [Get Started with Event Notification Service](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_ens_get_started.htm&release=264.0.0&type=5 "Configure your system to work with the Event Notification Service (ENS) in Marketing Cloud Engagement. The configuration process registers the callbacks and creates the subscriptions used to interact with your external system.")
- [Supported Notification Events](https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/ens-supported-events.htm)