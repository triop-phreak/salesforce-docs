---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 243e9a6924cd61fc8a27882bd446236701c34d331990db6c2b2df8b4a95cd104
title: Enable or Disable Subscription Tracking on Products (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_enable_or_disable_subscription_tracking_on_products_71804.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_or_disable_subscription_tracking_on_products_71804.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5977cedca61b3619e161537a79aa5b8f35655ff4f95c1aa9f145bb905ad15806
description: Multiplay Subscription Management lets you enable or disable the use of subscriptions to track assets. Subscription tracking determines whether assets or subscriptions are used to show information and drive workflows.
products:
  - Communications
release: "264"
---
# Enable or Disable Subscription Tracking on Products (Managed Package)

Multiplay Subscription Management lets you enable or disable the use of subscriptions to track assets. Subscription tracking determines whether assets or subscriptions are used to show information and drive workflows.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

To understand how you can use subscriptions and the impact of subscription tracking, see [Assets and Subscriptions in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_assets_and_subscriptions_in_mobile_subscriptionmanagement_66164.htm&release=264.0.0&type=5 "Multiplay Subscription Management lets you enable or disable the use of subscriptions to track assets. Subscription tracking determines whether you use assets or subscriptions to show information and drive workflows. You can enable or disable subscription tracking on products in the product catalog.").

To enable or disable subscription tracking on products:

1. Enable or disable the subscription flag on the required products:
    1. In the App Launcher, click **View All**.
    2. Go to All Items and then click **Vlocity Product Console**.
    3. Under Product Management, click the search icon that's next to **Product**.
    4. Either search for the product that you want to update or click the search icon to view all products.
    5. Click the edit icon next to the product that you want to update.
    6. On the **General Properties** subtab, select **Track as Subscription**.
    7. On the **Attributes and Fields** subtab, select **Is Customer Subscription**.
    8. Click **Save**.
2. Configure Matrixx integrations.
    
    If you enable subscriptions, the subscription ID is generated whenever a subscription is created and this subscription ID is used to identify a subscriber in Matrixx.
    
    If you disable subscriptions, to integrate with Matrixx, generate the subscription ID for a product and store this value. You might need to update some object to do this. For example, you could add a field on the asset object to store this ID. When a workflow communicates with the Matrixx instance, pass the subscription ID to the Matrixx instance. This process could require you to update some of the core components that are associated with the relevant workflow.