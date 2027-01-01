---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b11a6b80b63230a2508be57dfe5e0bf703547867b762f8e40d88af14d194939
title: Subscription Management in B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_arcsubscriptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_arcsubscriptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96fdc635530b892950b55acb8de642342211feb68f206f46e4c162ebb5427246
description: Buyers can amend, renew, or cancel their subscriptions from the subscriptions page in the store, and view subscription history. The history for each subscription shows a detailed timeline of all modifications made to the subscription, including amendments, renewals, and cancelations. Republish your store after enabling the feature. Merchants can amend, renew, and cancel a buyer's subscription by using the B2B Commerce APIs.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Subscription Management in B2B Stores

Buyers can amend, renew, or cancel their subscriptions from the subscriptions page in the store, and view subscription history. The history for each subscription shows a detailed timeline of all modifications made to the subscription, including amendments, renewals, and cancelations. Republish your store after enabling the feature. Merchants can amend, renew, and cancel a buyer's subscription by using the B2B Commerce APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Buyers can view their active subscriptions on the subscriptions page, along with options to amend, renew, or cancel each subscription. Buyers can also view the history of the subscription, including amendment, renewal, and cancellation details. The options to amend and cancel a subscription aren't available in the last term of a term-based subscription. However, the option to renew a term-based subscription is available only in the last term.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note If the Subscription History quick action isn't available in the subscriptions page, republish your store.

Watch the video to get a tour of the Commerce store experience.

If you can’t watch the video in full screen, open the video on a new tab: [Tour of the Commerce Store Experience](https://play.vidyard.com/uHciXXwAioSMwuZgu2Siwv).

Subscription amendments, renewals, and cancellations take effect at different times, and are distinctly represented within the history.

- **Amend**. If a buyer amends a subscription to increase the quantity of units in the subscription, then the amended subscription can take effect as early as the next day, depending on the date selected by the buyer. However, if a buyer amends a subscription to decrease the quantity of units in the subscription, then the amended subscription takes effect on the next billing date.
- **Renew**. When a buyer renews their subscription, the renewal takes effect on the day after the current subscription expires.
- **Cancel**. When a buyer cancels their subscription, the subscription is canceled on the next billing date. You can’t refund a subscription.

#### See Also

- [Commerce Subscription Cancellation](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_subscription_cancel_subscription.htm)
- [Commerce Subscription Renewal Initiation](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_subscription_initiate_renewal.htm)
- [Commerce Subscription Amendment Initiation](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_subscription_initiate_amendment.htm)