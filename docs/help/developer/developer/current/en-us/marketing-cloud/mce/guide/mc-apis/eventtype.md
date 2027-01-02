---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71c24c9473280795daf936157918ff6dbe325d4fc999dc6dd3cbac74472d1354
title: EventType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/eventtype.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/eventtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90b0de2ed8f93a9bbed1241bdbdf1ec88dd6630366f148c8e3be821d8b4818c4
products:
  - Marketing Cloud Engagement
---
# EventType

The tracking event categories for email engagement objects such as [BounceEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/bounceevent.md) and [ClickEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clickevent.md).

## Values

| Name                  | Description                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------- |
| `Click`               | Indicates that a subscriber clicked on a link in a message.                              |
| `DeliveredEvent`      | Indicates a message was delivered successfully.                                          |
| `ForwardedEmail`      | Indicates that a subscriber forwarded the message using the Forward to a Friend feature. |
| `ForwardedEmailOptIn` | Indicates that an opt-in occurred in a Forward to a Friend email.                        |
| `HardBounce`          | Indicates the message sent to a subscriber encountered a hard bounce.                    |
| `NotSent`             | Indicates a message wasn’t sent to a subscriber.                                         |
| `Open`                | Indicates that a message was opened by a subscriber.                                     |
| `OtherBounce`         | Indicates a message sent to a subscriber encountered an Other-type bounce.               |
| `Sent`                | Indicates number of messages sent. Indicates the message was sent to a subscriber.       |
| `SoftBounce`          | Indicates the message sent to a subscriber encountered a soft bounce.                    |
| `Survey`              | Indicates that a subscriber answered a survey question included in a message.            |
| `Unsubscribe`         | Indicates a subscriber unsubscribed from further communication via a link in a message.  |

## Related Items

- [BounceEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/bounceevent.md)
- [ClickEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clickevent.md)
- [OpenEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/openevent.md)
- [SentEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sentevent.md)
- [TrackingEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/trackingevent.md)
