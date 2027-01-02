---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55d23597e0393a47a6f3ab89bb3ebbc5306a40aa78f9115e44f430d61d27c10d
title: SubscriberResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/subscriberresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50c29ca5bdff3974475f02c2fef2159ced034aff7230bf98451ee006da6f3fb0
products:
  - Marketing Cloud Engagement
---
# SubscriberResult

Contains information about a send failure for a specific subscriber.

## Properties

| Name               | Data Type                   | Description                                                       |
| ------------------ | --------------------------- | ----------------------------------------------------------------- |
| `ErrorCode`        | String                      | Identifies the error of an API request via a numeric code.        |
| `ErrorCodeID`      | Int                         | A numeric code that corresponds to the error code.                |
| `ErrorDescription` | String                      | Contains a human-readable description of the error that occurred. |
| `Ordinal`          | Int                         | Indicates position of object within an array.                     |
| `Subscriber`       | [Subscriber](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriber.md) | Identifies subscriber used in call.                               |

## Related Items

- [TriggeredSendCreateResult](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsendcreateresult.md)
