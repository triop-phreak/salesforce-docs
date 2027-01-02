---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7d8da5ab03a072c3352a01e92650c529af152ac67f9ec4c02d8713082db0ca4
title: ComplexFilterPart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/complexfilterpart.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/complexfilterpart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d30810d5222516c684ae35a2eb3aa5fb086f173f6d47f8f2991dd33553b18bb8
products:
  - Marketing Cloud Engagement
---
# ComplexFilterPart

Defines a complex filter. Complex filters have two filter parts, which are connected with AND or OR logic.

## Properties

| Name                 | Data Type                                    | Description                                                                                                   |
| -------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `AdditionalOperands` | Array of [FilterPart](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/filterpart.md) objects | Not used.                                                                                                     |
| `LeftOperand`        | [FilterPart](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/filterpart.md)                  | Specifies condition on left filter part.                                                                      |
| `LogicalOperator`    | [LogicalOperators](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/logicaloperators.md)      | Specifies the type of logic used to connect the left and right filter parts. Possible values: `AND` and `OR`. |
| `RightOperand`       | [FilterPart](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/filterpart.md)                  | Specifies condition on right filter part.                                                                     |

## Related Items

- [Retrieve the Status of Programs Using AsyncActivityStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_the_status_of_programs_using_asyncactivitystatus.md)
