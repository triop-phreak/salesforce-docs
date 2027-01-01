---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a5b3cb9f37102448748c6be178a3c8c1036e31d9cb0e6b819966e53e3606968
title: Custom Collaboration Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_custom_collaboration_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_collaboration_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21bd6725c05cc49372b9bf9c49db6cbcf24b2b1dbd93bc86267fb85e6bad852f
description: Custom collaboration templates are JSON files that providers create to specify the required metadata attributes and the terms of a clean room collaboration. A custom template can support multiple use cases and multiple queries under each use case. To create a custom template, copy the sample JSON, specify the field values, and package the template into a clean room package. Or download the sample JSON from Data 360 Setup when you’re creating the clean room package.
products:
  - Data 360
release: "264"
---
# Custom Collaboration Templates

Custom collaboration templates are JSON files that providers create to specify the required metadata attributes and the terms of a clean room collaboration. A custom template can support multiple use cases and multiple queries under each use case. To create a custom template, copy the sample JSON, specify the field values, and package the template into a clean room package. Or download the sample JSON from Data 360 Setup when you’re creating the clean room package.

## Template Fields

A custom collaboration template includes these fields.

    
| Field Name | Data Type | Requirement | Accepted Values | Description |
| --- | --- | --- | --- | --- |
| `name` | string | Required | N/A | The name of the collaboration template. |
| `description` | string | Optional | N/A | A short description of the collaboration template. |
| `tables` | object | Required | N/A | The input tables used in a collaboration query. |
| `queries` | object | Required | N/A | The queries that run in the clean room collaboration to support a use case. |

## Table Configurations

Define each input table that the query uses under `tables`. Each table definition must include the `tableConfigs` property.

`tableConfigs` (array, required): A list of table definitions. Each entry represents one table configuration and must include these fields.

    
| Field Name | Data Type | Requirement | Accepted Values | Description |
| --- | --- | --- | --- | --- |
| `name` | string | Required | N/A | The name of the table. |
| `description` | string | Optional | N/A | A short description of the table definitions. |
| `role` | string | Required | Provider or Consumer | The role that is sharing the table in the collaboration. |
| `columns` | array | Required | N/A | The schema of the table, as an array of column definitions. See [Column Configurations](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_collaboration_templates.htm&release=264.0.0&type=5). |

## Column Configurations

The `columns` property defines the schema of a table. Each entry in the `columns` array represents a column and must include these fields.

    
| Field Name | Data Type | Requirement | Accepted Values | Description |
| --- | --- | --- | --- | --- |
| `name` | string | Required | N/A | The name of the column. |
| `description` | string | Optional | N/A | A description of the column and its intended usage in joins, aggregations, or filtering. |
| `type` | string | Required | STRING | The data type of the column. |
| `defaultValue` | string | Optional | N/A | The value Data 360 assigns to the column when a collaborator doesn't map it. Data 360 also uses this value to determine whether the attribute is required. |
| `tooltip` | string | Optional | N/A | Helper text that appears in the user interface to guide users during attribute mapping. |
| `matchPolicy` | object | Optional | N/A | Configuration used to consolidate multiple contact points into consolidated match keys for collaboration queries. |

## Required Attributes and Match Key Validation

Data 360 uses `defaultValue` and `matchPolicy` to determine which attributes collaborators must map.

- **Required attributes**: If an attribute omits `defaultValue`, Data 360 treats the attribute as mandatory. Collaborators must map it before the collaboration can become active.
- **Optional attributes**: A column with a `defaultValue` is optional. If a collaborator leaves it unmapped, Data 360 assigns the `defaultValue`.
- **Match key attributes**: A column with a `matchPolicy` appears in a separate match-key section. Collaborators must map at least one attribute in that section. If a column with a `matchPolicy` has no default value, Data 360 doesn’t treat it as a required field.

## Match Policy for Multiple Match Keys

To match records across more than one contact point, such as email, phone, or mobile ID, add an optional `matchPolicy` object to the relevant attributes. Data 360 unions those attributes into consolidated output columns. To find matches between provider and consumer data, your query joins on those output columns.

A single attribute with a `matchPolicy` still produces its own consolidated column under its alias, even if no other attribute shares it. Each `matchPolicy` definition includes these fields.

    
| Field Name | Data Type | Requirement | Accepted Values | Description |
| --- | --- | --- | --- | --- |
| `type` | string | Required when `matchPolicy` is present | Any string, such as EMAIL or PHONE | The match-key family, such as email or phone. |
| `alias` | string | Required when `matchPolicy` is present | Any string, such as matchkey | The output column a value lands in after the union. Shared alias values combine into one column that your query joins on. |

The `type` field determines the output row for an attribute. To keep two independent match keys separate, give them different `type` values. For example, `type: "EMAIL_PERSONAL"` for personal email and `type: "EMAIL_WORK"` for work email. Data 360 assigns each value its own row, and either one alone can match.

The `alias` field determines the output column for a value. To combine attributes into a single output column, give them the same alias, typically `matchkey`. Data 360 combines every attribute that shares an alias into one output column. The column is named as the alias value. For example, if the alias for `EMAIL_PERSONAL` and `EMAIL_WORK` is `matchkey`, Data 360 places both values in the same column but in different rows. So, `matchPolicy.type` adds a row with the same alias, and `matchPolicy.alias` adds a column.

In Salesforce-provided templates, when the collaborator runs a query, Data 360 builds this union separately for the provider's and consumer's mapped data. To find matches between the two parties' data, the query joins the two alias columns. Different `matchkeyType` values create separate rows, so any of those values can match the two datasets.

For custom templates, write the query so that it joins each party's data and then matches the two datasets. The query returns results only when the individual joins succeed for both parties.

If a collaborator doesn't map a match key, Data 360 unions only the match keys that they do map.

## Match Policy Example

This excerpt of the `columns` array unions four contact-point columns into `matchkey`.

```
{
            "name": "HashedEmailAddress",
            "description": "Contact ID hashed with SHA256, used as a match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "EMAIL",
              "alias": "matchkey"
            }
          },
          {
            "name": "ContactPointPhone",
            "description": "Phone number hashed with SHA256 used as a match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "PHONE",
              "alias": "matchkey"
            },
            "defaultValue": "ProviderContactPointPhone"
          },
          {
            "name": "MobileAdId",
            "description": "Mobile advertising identifier hashed with SHA256 used as a match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "MAID",
              "alias": "matchkey"
            },
            "defaultValue": "ProviderMobileAdId"
          },
          {
            "name": "OttId",
            "description": "OTT (over-the-top) identifier used as a match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "OTT",
              "alias": "matchkey"
            },
            "defaultValue": "ProviderOttId"
          }
```

The table shows how Data 360 projects the match key attributes into consolidated columns and rows for joining. Each match key type becomes its own row, and all rows share the `matchkey` column.

 
| Alias (match key) | Type |
| --- | --- |
| a665a45920422f9d417e... | EMAIL |
| 1a2b3c4d5e6f... | PHONE |
| AEBE52E7-03ee-455a... | MAID |
| ott\_user\_883921 | OTT |

In your custom query, join on `<matchPolicy.alias>` and `matchkeyType`. Columns whose alias is `matchkey_qualifier` supply the qualifier. Rows without one have a `NULL` qualifier.

```
SELECT
  Consumer.SegmentName AS Consumer_Segment,
  Provider.SegmentName AS Provider_Segment,
  COUNT(DISTINCT Provider.MemberId) AS Matched_Count
FROM Consumer
JOIN Provider
  ON Consumer.<matchPolicy.alias> = Provider.<matchPolicy.alias>
  AND Consumer.matchkeyType = Provider.matchkeyType
GROUP BY Consumer.SegmentName, Provider.SegmentName;
```

This query returns one row for each consumer and provider segment pair, with the count of matched members. The `matchkeyType` condition makes sure that values match only within the same identifier family (such as email-to-email or phone-to-phone).

## Query Configurations

The `queries` section defines all the queries that you want to allow on the combined dataset in a clean room. Each query must include the `queryConfigs` property.

`queryConfigs` (array, required): A list of query configurations. Each entry defines a single query and must include these fields.

    
| Field Name | Data Type | Requirement | Accepted Values | Description |
| --- | --- | --- | --- | --- |
| `name` | string | Required | N/A | The name of the query. |
| `description` | string | Optional | N/A | A short description of the query configurations. |
| `useCase` | string | Required | Overlap, Activation, or Custom | The use case that this query supports. |
| `type` | string | Required | SQL | The type of query. |
| `source` | string | Required | N/A | The actual SQL query text. Use explicit aliases for `SELECT` columns. If any table column includes a match policy, reference the alias columns and `matchkeyType` instead of the original column names. |
| `referencedTables` | array of strings | Required | N/A | A list of all tables that the query references. Add at least one table name per role in this field. |
| `queryParameters` | object | Optional | N/A | The dynamic parameters used in the query. Each `queryParameters` object contains a `queryParamConfigs` array. Each array entry has a `name`, a `type` and an optional `description`. See [Supported Data Types for Custom Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_templates_datatypes.htm&release=264.0.0&type=5 "The data types supported in custom templates vary based on the clean rooms platform. Adhere to supported data types for successful query execution. "). |
| `analysisConfigs` | object | Optional | N/A | The output options, such as `outputPath`. |

## Case-Sensitive Properties

Values for these properties are case-sensitive.

 
| Property | Accepted Values |
| --- | --- |
| `role` | Provider, Consumer |
| `useCase` | Overlap, Activation, Custom |
| Query `type` | SQL |
| Column `type` | STRING |

- **[Custom Collaboration Template Sample JSON](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_collab_template_json.htm&release=264.0.0&type=5)**  
    Copy the template code below or download it directly in Data 360 to begin creating your custom template. Fill in the required and optional fields with appropriate values.
- **[Supported Data Types for Custom Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_templates_datatypes.htm&release=264.0.0&type=5)**  
    The data types supported in custom templates vary based on the clean rooms platform. Adhere to supported data types for successful query execution.