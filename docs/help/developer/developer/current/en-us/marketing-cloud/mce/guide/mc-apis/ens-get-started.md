---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f58abbcb5dc2e7c11d5259638be0d4b72f1d6cb293c2c5c60b7c8f85b3d6123f
title: Get Started with Event Notification Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/ens-get-started.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ens-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d97cf5e1afceddec750fe6ad3abeb26ddfdc026851931b65523bb940a335f954
products:
  - Marketing Cloud Engagement
---
# Get Started with Event Notification Service

To begin using Event Notification Service (ENS), complete the prerequisites, and then configure your system to receive notifications.

## Prerequisites

[Set up your development environment](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-getting-started/get-started-index.md) to use Marketing Cloud Engagement APIs.
Next, in Installed Packages, [create an API integration](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/api-integration.md) to get a client ID and client secret. Use these permission settings for the API integration:

- **Event Notifications | Callbacks**: Read, Create, Update, Delete
- **Event Notifications | Subscriptions**: Read, Create, Update, Delete

**important:** Store your client ID and secret securely. Never hard-code these values into your apps or integrations.

## Set Up the Event Notification Service API

1.  Supply an HTTPS callback URL, also known as a webhook, for your application.
2.  [Register](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/createCallback.md) and [verify](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/verifyCallback.md) your callback URL.
3.  [Create a subscription](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/createSubscription.md) that requests notification events.

    A subscription indicates which event types to receive notifications for and which callback URL to receive them on.

4.  Prepare your system for the possibility of receiving a notification event more than one time.

    ENS delivers notifications at least one time per event.

To stop receiving notifications, pause the subscription. If you resume the subscription, ENS delivers only the event notifications that are generated after you resumed the subscription.

## Related Items

- _Knowledge Article_: [Salesforce IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000384438&type=1)
- _Salesforce Help_: [Event Notification Service](https://help.salesforce.com/articleView?id=mktg.mc_overview_ens.htm)
