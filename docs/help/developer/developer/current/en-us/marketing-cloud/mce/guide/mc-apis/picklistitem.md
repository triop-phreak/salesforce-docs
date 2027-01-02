---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb12bccfbe47bb5d4bc69dd8ab80bdd535d338734513140a09bd5e42c5420288
title: PicklistItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/picklistitem.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/picklistitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2afb1577bbc2736852405025c30aa39697d1ac701dd6704a7d13e7a229b59777
products:
  - Marketing Cloud Engagement
---
# PicklistItem

Defines values for a property. The object represents a single item in a restricted list.

## Properties

| Name             | Data Type | Description                                                                                                                                                                                                                                                           |
| ---------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `IsDefaultValue` | Boolean   | Indicates whether an item is the default value in a list.                                                                                                                                                                                                             |
| `Label`          | String    | Name or text that is displayed next to the field.                                                                                                                                                                                                                     |
| `Value`          | String    | Defines value to use in a filter or other object. In filters, the `BETWEEN` operator requires two Values. `IN` can handle multiple Values. All other operators require only one Value. `isNull` and `isNotNull` ignore any supplied values and don't return an error. |
