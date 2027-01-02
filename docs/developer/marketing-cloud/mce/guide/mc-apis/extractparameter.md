---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5c9e0441f9fab662809460e97ec7176e1f2093d1fdf0830845cda5f94b11979
title: ExtractParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/extractparameter.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extractparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53be7f95efc1ed28adf7d9080a75d36c2a9efd45f63c2c22b4925be62f03d6ba
products:
  - Marketing Cloud Engagement
---
# ExtractParameter

Defines a parameter for an extract.

## Properties

| Name    | Data Type | Description                                                                                                                                                                                                                                                                                   |
| ------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Name`  | String    | Name of the object or property.                                                                                                                                                                                                                                                               |
| `Value` | String    | Defines value to be used in filter or other object. In filters, the `BETWEEN` operator requires two values. The `IN` operator can handle multiple values. All other operators require only one value. Values of `isNull` or `isNotNull` ignore any supplied values and don’t return an error. |

## Related Items

- [Extract](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extract.md)
- [ExtractParameterDataType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extractparameterdatatype.md)
- [ExtractParameterDescription object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extractparameterdescription.md)
