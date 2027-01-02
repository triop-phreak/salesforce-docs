---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e4fa8f6472e41477e4c9b8077a29c0ba2ffa612fe11bfac5e509382a3491430
title: SMSAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/smsaddress_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/smsaddress_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bd90cb4a4f2a65fa2bd591f3fbabc5a0b43d93a9b317d818e6bc3e952f258b7
products:
  - Marketing Cloud Engagement
---
# SMSAddress

Defines an SMS address that is used to communicate with a Person.

### Properties

| Name          | Data Type                                          | Description                                    |
| ------------- | -------------------------------------------------- | ---------------------------------------------- |
| `Address`     | String                                             | Address used to communicate with a subscriber. |
| `AddressType` | String                                             | The type of address.                           |
| `Carrier`     | String                                             | Name of the SMS carrier.                       |
| `Statuses`    | Array of [AddressStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/addressstatus.md) objects | Array of status values for an address.         |
