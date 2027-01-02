---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa394a853fc85461c94645a9517b4e59425ac24a81b5cfc816246ce41a028c71
title: Folder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/folder.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29d104cf8280c6e350fcdb9380207e495cc921c2f8f22da216e0f242227a7499
products:
  - Marketing Cloud Engagement
---
# Folder

The Folder object is deprecated. Use DataFolder instead.

## Properties

| Name       | Data Type | Description                                                                                                                                                                                                                                                      |
| ---------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ID`       | Int       | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                                                                                       |
| `Name`     | String    | Name of the object or property.                                                                                                                                                                                                                                  |
| `ParentID` | Int       | Specifies the ID number of the parent account for Lock and Publish, On Your Behalf, Enterprise, and Enterprise 2.0 account children and business units.                                                                                                          |
| `Value`    | String    | Defines value to be used in filter or other object. In filters, the BETWEEN operator requires two values. IN can handle multiple values. All other operators require only one value. isNull and isNotNull ignores any supplied values and don't return an error. |

## Related Items

[DataFolder Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/datafolder.md)
