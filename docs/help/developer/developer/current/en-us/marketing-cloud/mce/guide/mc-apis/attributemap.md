---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bcdd20dbea07756162f44c9971a3faae3d01a792b0fbfc16360ef4c1c1f59c1
title: AttributeMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/attributemap.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/attributemap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7934b09ec3d819c0701694f47ade851ecc7ac2e7b2fcf27e4d5871207f9e3249
products:
  - Marketing Cloud Engagement
---
# AttributeMap

A data structure that contains metadata for attributes.

| Name                 | Data Type                                      | Description                                                                                                                                                                                                                                                     |
| -------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AdditionalData`     | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | Not used.                                                                                                                                                                                                                                                       |
| `ColumnName`         | String                                         | Not used.                                                                                                                                                                                                                                                       |
| `ColumnNameMappedTo` | String                                         | Not used.                                                                                                                                                                                                                                                       |
| `EntityName`         | String                                         | Not used.                                                                                                                                                                                                                                                       |
| `EntityNameMappedTo` | String                                         | Specifies the name of the external entity mapped to a column.                                                                                                                                                                                                   |
| `Name`               | String                                         | Name of the object or property.                                                                                                                                                                                                                                 |
| `Value`              | String                                         | Defines value to be used in filter or other object. In filters, the BETWEEN operator requires two Values. IN can handle multiple Values. All other operators require only one Value. isNull and isNotNull ignore any supplied values and don't return an error. |
