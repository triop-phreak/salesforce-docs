---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92f5808a003903572ff2b488a513dcdc7972713abca6f0703544653d5822f99d
title: Get Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-query-api-reference/metadata/c360a-api-v1-metadata.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cb4d20e0ce5f03b3d70ed420edccfdb7b067ec72c7c9288f0426aaccbcb4a4e
products:
  - Data 360
---
# Get Metadata

Retrieves metadata about entities, including calculated insights, engagement, profile, and other entities, and their relationships to other objects. For data lake objects and data model objects, response includes key qualifier field information. For each field, response includes associated key qualifier field name.

## Syntax

- **HTTP Method**: GET
- **Availability**: Data 360 v1.0, Salesforce API version 51.0 and later
- **Format**: REST
- **URI**: `/api/v1/metadata/`

## Query Parameters

| Parameter      | Type   | Description                                                                                                                                                                                                                 |
| -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| entityType     | string | Requested metadata entity type. By default, this parameter includes all available types. Valid values are `DataLakeObject`, `DataModelObject`, and `CalculatedInsight`.                                                     |
| entityCategory | string | Requested metadata entity category. By default, this parameter includes all available categories. This parameter isn't applicable for calculated insight entities. Valid values are `Profile`, `Engagement`, and `Related`. |
| entityName     | string | Requested metadata entity name. By default, this parameter includes all available categories and exhaustive entity list. Example: `UnifiedIndividual__dlm`.                                                                 |

## Response Structure

Response includes these properties.

| Property                         | Type   | Description                                      |
| -------------------------------- | ------ | ------------------------------------------------ |
| metadata                         | array  | Array of entity metadata objects.                |
| metadata[].fields                | array  | Array of field objects.                          |
| metadata[].fields[].name         | string | Field name.                                      |
| metadata[].fields[].displayName  | string | Human-readable field name.                       |
| metadata[].fields[].type         | string | Field data type.                                 |
| metadata[].fields[].keyQualifier | string | Associated key qualifier field, when applicable. |
| metadata[].indexes               | array  | Array of index objects.                          |
| metadata[].category              | string | Entity category.                                 |
| metadata[].name                  | string | Entity name.                                     |
| metadata[].displayName           | string | Human-readable entity name.                      |
| metadata[].relationships         | array  | Array of relationship objects.                   |
| metadata[].primaryKeys           | array  | Array of primary key objects.                    |

## Examples

### Request

```http
GET https://{TSE}.360a.salesforce.com/api/v1/metadata/
```

### Response

```json
{
  "metadata": [
    {
      "fields": [
        {
          "name": "ssot__BirthDate__c",
          "displayName": "Birth Date",
          "type": "DATE_TIME"
        },
        {
          "name": "ssot__LastName__c",
          "displayName": "Last Name",
          "type": "STRING"
        },
        {
          "name": "KQ_Id__c",
          "displayName": "Key Qualifier Individual Id",
          "type": "STRING"
        },
        {
          "name": "ssot__Id__c",
          "displayName": "Individual Id",
          "type": "STRING",
          "keyQualifier": "KQ_Id__c"
        },
        {
          "name": "ssot__DataSourceObjectId__c",
          "displayName": "Data Source Object",
          "type": "STRING"
        },
        {
          "name": "ssot__YearlyIncome__c",
          "displayName": "Yearly Income",
          "type": "NUMBER"
        },
        {
          "name": "ssot__FirstName__c",
          "displayName": "First Name",
          "type": "STRING"
        }
      ],
      "indexes": [],
      "category": "Profile",
      "name": "ssot__Individual__dlm",
      "displayName": "Individual",
      "relationships": [
        {
          "fromEntity": "ssot__Individual__dlm",
          "toEntity": "IndividualIdentityLink__dlm",
          "fromEntityAttribute": "ssot__Id__c",
          "toEntityAttribute": "SourceRecordId__c",
          "cardinality": "ONETOONE"
        },
        {
          "fromEntity": "ssot__ContactPointPhone__dlm",
          "toEntity": "ssot__Individual__dlm",
          "fromEntityAttribute": "ssot__PartyId__c",
          "toEntityAttribute": "ssot__Id__c",
          "cardinality": "NTOONE"
        }
      ],
      "primaryKeys": [
        {
          "name": "ssot__Id__c",
          "displayName": "Individual Id",
          "indexOrder": "1"
        }
      ]
    },
    {
      "fields": [
        {
          "name": "ssot__DataSourceId__c",
          "displayName": "Data Source",
          "type": "STRING"
        },
        {
          "name": "ssot__DataSourceObjectId__c",
          "displayName": "Data Source Object",
          "type": "STRING"
        },
        {
          "name": "KQ_Id__c",
          "displayName": "Key Qualifier Party Id",
          "type": "STRING"
        },
        {
          "name": "ssot__Id__c",
          "displayName": "Party Identification Id",
          "type": "STRING",
          "keyQualifier": "KQ_Id__c"
        }
      ],
      "indexes": [],
      "category": "Related",
      "name": "ssot__PartyIdentification__dlm",
      "displayName": "Party Identification",
      "relationships": [],
      "primaryKeys": [
        {
          "name": "ssot__Id__c",
          "displayName": "Party Identification Id",
          "indexOrder": "1"
        }
      ]
    },
    {
      "name": "Avg_Spends__cio",
      "displayName": "Avg Spends",
      "dimensions": [
        {
          "name": "Id__c",
          "displayName": "Id",
          "type": "STRING"
        },
        {
          "name": "FirstName__c",
          "displayName": "First Name",
          "type": "STRING"
        }
      ],
      "measures": [
        {
          "name": "Avg_Spend__c",
          "displayName": "Avg Spend",
          "type": "NUMBER",
          "rollupable": true
        }
      ],
      "relationships": [
        {
          "fromEntity": "ssot__Individual__dlm",
          "toEntity": "Avg_Spends__cio"
        }
      ],
      "partitionBy": "Id__c"
    }
  ]
}
```

## Notes

- Key qualifier fields are included for data lake objects and data model objects.

## Related Documentation

- [Get Metadata Entities](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-metadata-entities.md)
- [Retrieve Metadata](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-metadata-api.md)
