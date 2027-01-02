---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac770a792e11de5ea9abad4ea844cfead85b0ab04c2a6f67a8eb4068531b1465
title: Subscription Filters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/ens-subscription-filters.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ens-subscription-filters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 454ec7f2a68a4a2c673d069e0c890c1d684691e3d8850219639228f472ec075d
products:
  - Marketing Cloud Engagement
---
# Subscription Filters

An Event Notification Service (ENS) subscription can filter the notifications that it sends to the associated callback. Express filters as a list of one or more name-value pairs.

For ENS to deliver the notification to the callback, all the name-value pairs in the filter must be true.

## Subscription Filtering Data Items

These data items are available for subscription filtering for each transactional send event type.

| Notification Event Category | Notification Event Type                                                                                                   | Data Items Available for Filtering                          |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `TransactionalSendEvents`   | `EmailSent`, `SMSSent`                                                                                                    | `definitionKey`                                             |
| `TransactionalSendEvents`   | `EmailNotSent`, `SMSNotSent`                                                                                              | `definitionKey`, `statusCode`                               |
| `TransactionalSendEvents`   | `EmailBounced`                                                                                                            | `definitionKey`, `bounceCode`, `smtpReason`                 |
| `SendEvents`                | `AutomationInstanceStarted`                                                                                               | `automationName`, `automationCustomerKey`, `automationType` |
| `SendEvents`                | `AutomationInstanceCompleted`                                                                                             | `automationName`, `automationCustomerKey`, `automationType` |
| `SendEvents`                | `AutomationInstanceStopped`                                                                                               | `automationName`, `automationCustomerKey`, `automationType` |
| `SendEvents`                | `AutomationInstanceErrored`                                                                                               | `automationName`, `automationCustomerKey`, `automationType` |
| `SendEvents`                | `AutomationInstanceSkipped`                                                                                               | `automationName`, `automationCustomerKey`, `automationType` |
| `SendEvents`                | `PushSent`, `PushNotSent`, `PushBounced`                                                                                  | `sendMethod`                                                |
| `EngagementEvents`          | `PushOpen`, `OttSent`, `OttDelivered`, `OttRead`, `OttFailed`, `PushDeliveryReceipt`, `PushImageClick`, `PushButtonClick` | `sendMethod`                                                |

For example, to filter `TransactionalSendEvents.EmailSent` events for a specific transactional send definition, include this subscription filter in the subscription.

```
definitionKey=12345
```

If you apply this filter to a subscription for `TransactionalSendEvents.EmailSent` events, the callback receives `TransactionalSendEvents.EmailSent` notification events only for the transactional send definition of `12345`. ENS filters all other `TransactionalSendEvents.EmailSent` notification events.

## Regular Expressions

ENS supports pattern matching using regular expressions (regex). ENS uses the RE2 regex engine, which offers high performance, enhanced security, and efficient handling of large inputs. However, it doesn’t support some advanced regex features, such as:

- Backreferences
- Look-ahead and look-behind assertions
- Conditional expressions
- Recursion
- Balancing groups

For a complete list of regex functions that RE2 supports, see _Github_: [RE2 Syntax](https://github.com/google/re2/wiki/Syntax).

To prevent long-running expressions from impacting performance, ENS enforces a timeout on filters. If a filter that includes regex times out, the system processes the filter without the regex. Additionally, if a filter contains invalid regex, the system drops the event. For these reasons, we recommend that you test regex filters before you use them in production use cases.
