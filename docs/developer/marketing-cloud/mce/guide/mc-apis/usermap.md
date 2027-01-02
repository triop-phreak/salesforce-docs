---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c264840d95f896af71bb69c50f4a1740d72a5ca6f13645dad2a7f1f69f5fe265
title: UserMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/usermap.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/usermap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81d64846d5474d71307b537745a2e9cfe695dfe629a62d607fedc4736af4723a
products:
  - Marketing Cloud Engagement
---
# UserMap

Describes a user that’s mapped to an external user.

## Properties

| Name             | Data Type                                      | Description                                                                                                                                                                                                                                                      |
| ---------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AdditionalData` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | Not used.                                                                                                                                                                                                                                                        |
| `ETAccountUser`  | [AccountUser](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/accountuser.md)                  | Specifies the user mapped to an external user.                                                                                                                                                                                                                   |
| `Name`           | String                                         | Name of the object or property.                                                                                                                                                                                                                                  |
| `Value`          | String                                         | Defines value to be used in filter or other object. In filters, the BETWEEN operator requires two Values. IN can handle multiple Values. All other operators require only one Value. isNull and isNotNull ignores any supplied values and don't return an error. |
