---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51ae125fa530e79be906b9d9945adb3fb949f200e35ee669430c3b4f5d0bda0f
title: ImportDefinitionFieldMappingType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/importdefinitionfieldmappingtype.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/importdefinitionfieldmappingtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a6e617299c1a882861e991828ccd7e81e24e2efd1e809e84a2936fc43c01ae1
products:
  - Marketing Cloud Engagement
---
# ImportDefinitionFieldMappingType

The strategies for mapping columns in an import file to fields in a data extension or list.

## Values

| Name                      | Description                                                                                                                                                                                                                                                                 |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `InferFromColumnHeadings` | Indicates that during the import, Marketing Cloud Engagement matches field headings in the import file to the data extension fields based on similarities in the text and values.                                                                                           |
| `ManualMap`               | Indicates that all relationships between fields in an import file and a data extension are explicitly stated in the API call.                                                                                                                                               |
| `MapByOrdinal`            | Indicates that during the import, Marketing Cloud Engagement maps fields from an import field to the data extension by their position in the file. Use a 0-based ordinal when importing to a subscriber list, and use a 1-based ordinal when importing to a data extension. |

## Related Items

- [ImportDefinitionFieldMap](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/importdefinitionfieldmap.md)
