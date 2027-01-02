---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca31d22af063f9f3896d959d81671edccfadeb280f8b40aca83d0f16e31d5073
title: Get Metadata Entities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-query-api-reference/metadata/c360a-api-v1-metadata-entities.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-metadata-entities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46246a57c5a2659963e51df0f36d5218c3320129be487cee10406c9f08adffff
products:
  - Data 360
---
# Get Metadata Entities

Retrieves a flat list of data lake objects, data model objects, and calculated insights. Unlike [GET /api/v1/metadata](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-metadata.md), this endpoint doesn't return entity fields, indexes, relationships, or primary keys.

## Syntax

- **HTTP Method**: GET
- **Format**: REST
- **URI**: `/api/v1/metadataEntities`

## Authentication

Use a JSON Web Token (JWT) that includes at least one of these scopes:

- `cdpprofile`
- `cdp_profile_api`
- `cdpquery`
- `cdp_query_api`

## Query Parameters

All query parameters are optional.

| Parameter      | Type   | Description                                                                                                                                                                                                                 |
| -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| entityType     | string | Filters entities by type. By default, this parameter returns all entity types. Valid values are `DataLakeObject`, `DataModelObject`, and `CalculatedInsight`.                                                               |
| entityCategory | string | Filters entities by category. By default, this parameter returns all entity categories. This parameter doesn't apply to calculated insights. Valid values are `Profile`, `Engagement`, `Related`, and `Segment_Membership`. |

## Response Structure

A successful response returns these properties.

| Property                  | Type    | Description                                                                                                          |
| ------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------- |
| entities                  | array   | Array of entity objects.                                                                                             |
| entities[].entityName     | string  | Entity API name.                                                                                                     |
| entities[].displayName    | string  | Human-readable entity name.                                                                                          |
| entities[].entityType     | string  | Entity type.                                                                                                         |
| entities[].entityCategory | string  | Entity category. This value is an empty string when an entity has no category.                                       |
| done                      | boolean | Indicates whether all entities are returned. This value is always `true`.                                            |
| nextBatchId               | string  | Identifier for next batch of results. This property isn't used because the full entity list returns in one response. |

## Examples

### Request

```http
GET https://{TSE}.360a.salesforce.com/api/v1/metadataEntities
```

### Response

```json
{
  "entities": [
    {
      "entityName": "ssot__Individual__dlm",
      "displayName": "Individual",
      "entityType": "DataModelObject",
      "entityCategory": "Profile"
    },
    {
      "entityName": "Avg_Spends__cio",
      "displayName": "Avg Spends",
      "entityType": "CalculatedInsight",
      "entityCategory": ""
    }
  ],
  "done": true
}
```

## Status Codes

| Status Code | Description  |
| ----------- | ------------ |
| 200         | Success.     |
| 400         | Bad request. |

## Related Documentation

- [Get Metadata Entities](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-metadata.md)
- [Retrieve Metadata](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-metadata-api.md)
