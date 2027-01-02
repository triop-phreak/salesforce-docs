---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 533743b093b54f8477629b47ee2a83722c0e12a527725599081b76aa6f5242bb
title: SubscriberAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/subscriberaddress_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberaddress_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50515dfa10aa9586f8e5d5a337f833adc5d633959c9914000fd6bd772f99f2e4
products:
  - Marketing Cloud Engagement
---
# SubscriberAddress

An address used to communicate with a person. The address is the base class from which other address classes, such as SMSAddress and EmailAddress, derive.

### Properties

| Name          | Data Type                                          | Description                                    |
| ------------- | -------------------------------------------------- | ---------------------------------------------- |
| `Address`     | String                                             | Address used to communicate with a subscriber. |
| `AddressType` | String                                             | The type of address.                           |
| `Statuses`    | Array of [AddressStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/addressstatus.md) objects | Array of status values for an address.         |

## Related Items



- [EmailAddress](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/emailaddress.md)
