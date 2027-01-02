---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 777469c439c4c4a4247148d0a513b01c78f73610433ea882f26862c7aa7a23ac
title: Owner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/owner_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f58fd40b0812d4fd2a54344d0b331da3bb9c44e05079bb6f4665fc4e6e5df10
products:
  - Marketing Cloud Engagement
---
# Owner

Specifies the owner of a subscriber for triggered sends. Use the `Client` object to specify the On-Your-Behalf AccountID as the owner of the triggered send. Otherwise, use the FromAddress and FromName to specify the owner.

## Properties

| Name          | Data Type                      | Description                                               |
| ------------- | ------------------------------ | --------------------------------------------------------- |
| `Client`      | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object | Specifies the account ownership and context of an object. |
| `FromAddress` | String                         | Indicates From address associated with a object.          |
| `FromName`    | String                         | Specifies the default email message From Name.            |
