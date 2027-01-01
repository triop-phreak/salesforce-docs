---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6347d0f627729aae3b285ed682d451ee2b1e6c13748bc8efc0c4c37b0dd8be9
title: Manage Features as an Agent in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_manage_features_as_an_agent_in_mobile_subscriptionmanagement_68603.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_manage_features_as_an_agent_in_mobile_subscriptionmanagement_68603.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0315768b1f3243e127efe06eec0535f17c413169b414b3bc10ac00488f4a8b34
description: Agents can activate or deactivate various mobile subscriptions on behalf of a subscriber.
products:
  - Communications
release: "264"
---
# Manage Features as an Agent in Multiplay Subscription Management (Managed Package)

Agents can activate or deactivate various mobile subscriptions on behalf of a subscriber.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The following features are available by default:

- Caller ID
- Voice Mail
- Call Waiting
- International Calling
- Roaming

An agent can't make changes if the subscription has an active order. After features are changed and confirmed, an order is automatically created and submitted. The updated features are assetized as part of the order. The following diagram shows the process for changing subscription features.

![Manage Subscription Features Process Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/vpl_manage-subscription-features-process.png)

1. Use Interaction Launcher to verify a subscriber and start a customer interaction.
2. On the subscription card, click **Manage features**.
3. Enable or disable specific features, as requested by the subscriber.
4. Confirm your changes.
5. The changes are displayed. Click **Back to Home** to exit the workflow.