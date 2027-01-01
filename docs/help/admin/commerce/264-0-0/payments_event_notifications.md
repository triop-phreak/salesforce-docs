---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bab7cb9ccd8f663dceb49f546da39f756777c7dbe17f8ae8277326861f63ab6
title: Payments Event Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_event_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_event_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a13f19694a99cea19aa2b8f1dc6c8383a14352b3d0ec7e558cd310334fe5db92
description: To ensure smooth operation, get notified of Payments platform events as a transaction goes through its lifecycle. Events can include payment authorizations, captures, and refunds.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Payments Event Notifications

To ensure smooth operation, get notified of Payments platform events as a transaction goes through its lifecycle. Events can include payment authorizations, captures, and refunds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Salesforce Payments uses a high-scale asynchronous architecture, so events focus on client-side activity at the end user’s browser. Examples of asynchronous events are payment authorizations, captures, and refunds.

To get notified of these platform events, incorporate them into flows or Apex triggers. Use any notification mechanism that flows or triggers support, such as Slack, SMS, or email, or a Lightning notification app.

Payments platform events are generated automatically and represented by these objects:

- [PaymentIntentEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentintentevent.htm)
- [MerchantAccountEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_merchantaccountevent.htm)
- [PaymentLinkEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentlinkevent.htm)
- [SavedPaymentMethodEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_savedpaymentmethodevent.htm)

#### See Also

- [Define and Manage Platform Events](https://help.salesforce.com/s/articleView?id=platform.platform_events.htm&type=5&language=en_US)
- [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)