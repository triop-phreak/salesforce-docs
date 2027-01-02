---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86896de1c76b0219dd3eddd132a5bfcd97544b3291555f512674208304f60e2d
title: ImportDefinitionUpdateType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/importdefinitionupdatetype.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/importdefinitionupdatetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eae121676ba14b6e6a26b0d83bc39f23e15ee9c912c4499608b3025671cccb94
products:
  - Marketing Cloud Engagement
---
# ImportDefinitionUpdateType

The merge and overwrite behaviors available when an import definition runs against a list or data extension.

## Values

| Name                | Description                                                                                                                                                                                               |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AddAndDoNotUpdate` | Indicates that the import adds new subscribers but ignores existing subscribers. This property applies to both subscriber lists and data extensions. It corresponds to the **Add Only** option.           |
| `AddAndUpdate`      | Indicates that the import adds new subscribers and updates existing subscribers. This property applies to both subscriber lists and data extensions. It corresponds to the **Add and Update** option.     |
| `ColumnBased`       | Indicates that information in the import is updated based on column values.                                                                                                                               |
| `Merge`             | Not used.                                                                                                                                                                                                 |
| `Overwrite`         | Indicates that the import overwrites all existing data. This property applies to data extensions, and it can be used only if the primary key is unavailable.                                              |
| `UpdateButDoNotAdd` | Indicates that the import updates existing subscribers but doesn’t add new subscribers. This property applies to both subscriber lists and data extensions. It corresponds to the **Update Only** option. |

## Related Items

- [ImportDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/importdefinition.md)
