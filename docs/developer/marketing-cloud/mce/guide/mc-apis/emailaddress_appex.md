---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd61252e05803d216b52232fc39b10166d345c71192eeb36c8e195e0fad44fdf
title: EmailAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/emailaddress_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/emailaddress_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 714f8f372ebf73b602317ed3485d114c67a22a3d263963a79efc12fab57eb94f
products:
  - Marketing Cloud Engagement
---
# EmailAddress

Defines an email address that’s used to communicate with a subscriber.

## Properties

| Name          | Data Type                                          | Description                                                                            |
| ------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `Address`     | String                                             | Address used to communicate with a subscriber.                                         |
| `AddressType` | String                                             | The type of address.                                                                   |
| `Statuses`    | Array of [AddressStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/addressstatus.md) objects | Array of status values for an address.                                                 |
| `Type`        | [EmailType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/emailtype.md)                          | Indicates the type of email to send to the address. Possible values: `Text` or `HTML`. |
