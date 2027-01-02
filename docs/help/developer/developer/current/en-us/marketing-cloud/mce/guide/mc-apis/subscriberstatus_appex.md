---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1189bd984dc0bee6d3eff794460834064470ce206893b716b916a3347492c9c7
title: SubscriberStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/subscriberstatus_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberstatus_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 522d8e5534508b5923d0f4124569699828a5ec59e84b6c75d0dbb83c58c8ca49
products:
  - Marketing Cloud Engagement
---
# SubscriberStatus

Specifies the status of a subscriber.

### Properties

| Name           | Data Type                               | Description                                                                 |
| -------------- | --------------------------------------- | --------------------------------------------------------------------------- |
| `Active`       | [SubscriberStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberstatus.md) | Indicates an active subscriber that can receive communication.              |
| `Bounced`      | [SubscriberStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberstatus.md) | Specifies if email to a subscriber has returned with a bounce notification. |
| `Deleted`      | [SubscriberStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberstatus.md) | Indicates the subscriber has been deleted.                                  |
| `Held`         | [SubscriberStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberstatus.md) | Specifies held status for subscriber.                                       |
| `Unsubscribed` | [SubscriberStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberstatus.md) | Indicates a subscriber has unsubscribed from a list.                        |
