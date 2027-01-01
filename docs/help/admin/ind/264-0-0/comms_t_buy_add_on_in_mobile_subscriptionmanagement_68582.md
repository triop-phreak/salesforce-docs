---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9be316ddfff732bd97123e41f4b8156c6affee06f42e8db0dca3e60a4ee17760
title: Buy Add-On in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_buy_add_on_in_mobile_subscriptionmanagement_68582.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_buy_add_on_in_mobile_subscriptionmanagement_68582.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4101210ea833f961b873f17a68ce8c5f61225589598ebf97a85d60538ebb528
description: This workflow enables agents to purchase add-ons on behalf of a subscriber. Add-ons allow subscribers to associate additional voice, data, or text message usage with their subscription.
products:
  - Communications
release: "264"
---
# Buy Add-On in Multiplay Subscription Management (Managed Package)

This workflow enables agents to purchase add-ons on behalf of a subscriber. Add-ons allow subscribers to associate additional voice, data, or text message usage with their subscription.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The following diagram shows the sequence of actions in the Buy Add-On process.

![Buy Add-On process diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/vpl_buy-add-on-process.png)

The agent (on behalf of the customer) initiates the process with an action link for a specific mobile subscription. This add-on process is valid if the customer has no other open order. A list of add-on products defined in the product catalog are shown to choose from. The relevant add-on offers are displayed based on whether the subscription is prepaid or postpaid. The user selects an add-on on behalf of the customer and confirms payment.

1. Use Interaction Launcher to verify a subscriber and start a customer interaction.
2. On the subscription card, click **Buy add-ons**.
3. Select the add-on requested by the subscriber.
4. Confirm the selection.
5. This workflow assumes that payment is made over IVR. If payment is successful, click **Yes** and then click **Next**.
6. The order is placed and the order details are displayed. Click **Done** to exit the workflow.