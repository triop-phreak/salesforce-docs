---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f427859a02c5a9c7af76857f936c3c2da69cb3f27c7d1539b8a687843f6810c
title: Get All Calculated Insights Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-query-api-reference/calculated-insights/c360a-api-v1-insight-metadata.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-insight-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85ccc2481d8a519ac9b2fd6003209107e575354d0ef90bdae6b24c97aa927236
products:
  - Data 360
---
# Get All Calculated Insights Metadata

Retrieves metadata for all available calculated insights in your Data 360 instance. This endpoint returns detailed information about dimensions, measures, and relationships for each calculated insight.

## Syntax

- **HTTP Method**: GET
- **Availability**: Data 360 v1.0, Salesforce v51.0
- **Format**: REST
- **URI**: `/api/v1/insight/metadata`

## Response Structure

The response includes an array of metadata objects, each containing:

- `name`: The unique identifier of the calculated insight
- `displayName`: The human-readable name of the calculated insight
- `dimensions`: Array of dimension objects with name, displayName, and type
- `measures`: Array of measure objects with name, displayName, type, and rollupable flag
- `relationships`: Array of relationship objects showing connections between entities
- `partitionBy`: The field used for partitioning the data

## Examples

### Request

```http
GET https://{TSE}.360a.salesforce.com/api/v1/insight/metadata
```

### Response

```json
{
  "metadata": [
    {
      "name": "runner_ci__cio",
      "displayName": "runner ci",
      "dimensions": [
        {
          "name": "runner_id__c",
          "displayName": "runner id",
          "type": "NUMBER"
        }
      ],
      "measures": [
        {
          "name": "total_exercises__c",
          "displayName": "total exercises",
          "type": "NUMBER",
          "rollupable": true
        },
        {
          "name": "total_km__c",
          "displayName": "total km",
          "type": "NUMBER",
          "rollupable": true
        }
      ],
      "relationships": [
        {
          "fromEntity": "runner__dlm",
          "toEntity": "runner_ci__cio"
        },
        {
          "fromEntity": "Exercises__dlm",
          "toEntity": "runner_ci__cio"
        }
      ],
      "partitionBy": "runner_id__c"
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

- The response includes all calculated insights available to the authenticated user
- Each insight's metadata includes all available dimensions and measures
- Relationship information helps understand data connections between different entities
- The partitionBy field indicates how the data is organized for efficient querying
