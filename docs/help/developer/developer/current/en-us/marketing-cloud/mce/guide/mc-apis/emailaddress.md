---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b525a0efba2e7fe8190e5b10b6716189830540a8d39237017efa2b2e2bc5721
title: EmailAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/emailaddress.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/emailaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d5224f72340433b2f1941e392f9c45058fcbaca9a0a905fd2186f71d52e902f
products:
  - Marketing Cloud Engagement
---
# EmailAddress

Represents an email address for a subscriber.

## Properties

| Name          | Data Type                                          | Description                                                                                                                                                                                   |
| ------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Address`     | String                                             | The physical mailing address required at the bottom of all email messages contains the information described by this property (no P.O. Boxes). The address used to communicate with a Person. |
| `AddressType` | String                                             | Indicates what type of address this object represents.                                                                                                                                        |
| `Statuses`    | Array of [AddressStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/addressstatus.md) objects | Array of status values for an address.                                                                                                                                                        |
| `Type`        | [EmailType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/emailtype.md) object                   | Indicates the type of email to send to the address. Possible values: `Text` or `HTML`.                                                                                                        |

## Related Items

- [Unsubscribe and Log an UnsubEvent with a LogUnsubEvent Execute Call](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/unsubscribing_and_logging_an_unsubevent_with_a_logunsubevent_execute_call.md "Unsubscribing_and_Logging_an_UnsubEvent_with_a_LogUnsubEvent_Execute_Call")
