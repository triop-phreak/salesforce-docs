---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34589f29644b1461344b445a2c0927b4468768acfe1381c7a3f2d98b925c2989
title: ImportDefinitionColumnBasedActionType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/importdefinitioncolumnbasedactiontype.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/importdefinitioncolumnbasedactiontype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7911431f87601b9078a28183f08a478cc1af0063daa7227cc71fa26b16e8a926
products:
  - Marketing Cloud Engagement
---
# ImportDefinitionColumnBasedActionType

The row-level outcomes for a column-based import. Use this data type for `ControlColumnActions.Action` and `ControlColumnDefaultAction` when `UpdateType` is `ColumnBased`.

## Values

| Name                | Description                                                                                                                                                                                           |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AddAndUpdate`      | Indicates that the import adds new subscribers and updates existing subscribers. It corresponds to the **Add and Update** option.                                                                     |
| `AddButDoNotUpdate` | Indicates that the import adds new subscribers but doesn’t update existing subscribers. It corresponds to the **Add Only** option.                                                                    |
| `Delete`            | Indicates that the import deletes matching subscribers.                                                                                                                                               |
| `Skip`              | Indicates that the import takes no action on the matching row.                                                                                                                                        |
| `UpdateButDoNotAdd` | Indicates that the import updates existing subscribers but doesn’t add subscribers. This property applies to both subscriber lists and data extensions. It corresponds to the **Update Only** option. |

## Related Items

- [ImportDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/importdefinition.md)
- [ImportDefinitionColumnBasedAction](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/importdefinitioncolumnbasedaction.md)
