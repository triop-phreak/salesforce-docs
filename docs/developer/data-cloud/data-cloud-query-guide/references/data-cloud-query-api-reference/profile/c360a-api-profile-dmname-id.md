---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 549aa05a979c01d28fbac6cc3e69f250f190bc75aa35f0d08db6e7b6229f5370
title: Get Profile Data by ID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-query-api-reference/profile/c360a-api-profile-dmname-id.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-profile-dmname-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fa85fc5b568a02562c166d43d9110bd9280b4ff16ebf3d2c8b463bc1fe50712
products:
  - Data 360
---
# Get Profile Data by ID

Retrieves a specific profile record by its unique identifier. This endpoint allows you to access complete record data including all specified fields.

## Syntax

- **HTTP Method**: GET
- **Availability**: Data 360 v1.0, Salesforce v51.0
- **format**: REST
- **URI**: `/api/v1/profile/{dataModelName}/{Id}`

## Path Parameters

| Parameter     | Type   | Description                                                                          |
| ------------- | ------ | ------------------------------------------------------------------------------------ |
| dataModelName | string | Required. The unique identifier of the data model object. Example: `Individual__dlm` |
| Id            | string | Required. The unique identifier of the record to retrieve. Example: `123`            |

## Query Parameters

| Parameter | Type   | Description                                                                                    |
| --------- | ------ | ---------------------------------------------------------------------------------------------- |
| fields    | string | Comma-separated list of fields to include in the response. Example: `FirstName__c,LastName__c` |
| searchkey | string | Field to search by. Example: `Email__c`                                                        |

## Response Structure

The response includes:

- `data`: Array of record objects containing the requested data
- `done`: boolean indicating if all results have been returned

## Examples

### Request

```http
GET https://{TSE}.360a.salesforce.com/api/v1/profile/Individual__dlm/123?fields=FirstName__c,LastName__c
```

### Response

```json
{
  "data": [
    {
      "FirstName__c": "John",
      "LastName__c": "Doe"
    }
  ],
  "done": true
}
```

## Notes

- You must explicitly specify fields to retrieve more than 10 fields
- The record ID must be a valid identifier in the data model object
- The response includes only the specified fields
- If no fields are specified, up to 10 fields are returned
- The API supports both primary and secondary key lookups
