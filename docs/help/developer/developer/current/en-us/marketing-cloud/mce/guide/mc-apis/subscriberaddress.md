---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f26a39ff3405b45a28425339b51c48f01bfde67d52481f924e727e72c6f0b378
title: SubscriberAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/subscriberaddress.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1f3cc21b52a39f095958878a3689490f6a61804cf1405ed75def3f1f15fcaa1
products:
  - Marketing Cloud Engagement
---
# SubscriberAddress

The SubscriberAddress object is an address used to communicate with a person. The address is the base class from which other address classes (such as SMSAddress and EmailAddress) derive.

## Properties

| Name          | Data Type                                          | Description                                                                                                                                                                                   |
| ------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Address`     | String                                             | The physical mailing address required at the bottom of all email messages contains the information described by this property (no P.O. Boxes). The address used to communicate with a Person. |
| `AddressType` | String                                             | Indicates what type of address this object represents.                                                                                                                                        |
| `Statuses`    | Array of [AddressStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/addressstatus.md) objects | Array of status values for an address.                                                                                                                                                        |

## Related Items



- [EmailAddress](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/emailaddress.md)
