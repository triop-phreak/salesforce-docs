---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6118a5aa53df5dcb4d92e64351ada2513fba65a094aa50b8c10a64d33220e9f6
title: Get Data Graph Data by Record ID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-query-api-reference/data-graph/c360a-api-v1-data-graphs-name-id.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-data-graphs-name-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e396e45eda92df0aa2c6aa840bf03bc0cce69cb5e6c5aeb24dd2516808b9de2
products:
  - Data 360
---
# Get Data Graph Data by Record ID

Retrieves a specific record from a data graph by its unique identifier. Use the `fields` and `filters` query parameters to return selected fields and records from related data model objects (DMOs).

## Syntax

- **HTTP Method**: GET
- **Availability**: Data 360 v1.0, Salesforce v51.0
- **Format**: REST
- **URI**: `/api/v1/dataGraph/{dataGraphEntityName}/{id}?live=true/false&fields=[]&filters=[]`

## Path Parameters

| Parameter           | Type   | Description                                                                                                                |
| ------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------- |
| dataGraphEntityName | string | Required. The unique identifier of the data graph. Example: `individual_eng_dg`                                            |
| id                  | string | Required. The unique identifier of the record to retrieve. The ID must be a primary key of the root DMO. Example: `100005` |

## Query Parameters

| Parameter | Type    | Description                                                                                                                                                                                          |
| --------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| live      | boolean | Retrieves the latest data graph data based on the underlying DMOs and CIOs if set to true. Retrieves precalculated data graph data by default. This parameter doesn't support real-time data graphs. |
| fields    | string  | Optional. Comma-separated list of fully qualified field paths to include in the response. Alias fields with `originalPath=aliasName`.                                                                |
| filters   | string  | Optional. Comma-separated list of filter expressions that use fully qualified field paths and comparison operators (`=`, `>=`, `<=`, `>`, `<`).                                                      |

## Header Parameters

| Parameter | Type   | Description                               |
| --------- | ------ | ----------------------------------------- |
| dataspace | string | The dataspace that the query executes in. |

## Response Structure

The response includes:

- `data`: Array of objects containing the requested data
- `done`: boolean indicating if all results have been returned

## Retrieve Specific Fields with Projections

For projection syntax, limitations, and examples, see [Use Projections to Retrieve Specific Fields](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-data-graphs-overview.md#use-projections-to-retrieve-specific-fields).

## Examples

### Request

```http
GET https://{TSE}.360a.salesforce.com/api/v1/dataGraph/individual_eng_dg/100005
```

### Response

```json
{
  "data": [
    {
      "json_blob__c": "{\"ssot__Id__c\":\"100005\",\"UnifiedLinkssotIndividualIr1__dlm\":[{\"SourceRecordId__c\":\"10000001\",\"UnifiedRecordId__c\":\"100005\",\"ssot__Individual__dlm\":[{\"ssot__FirstName__c\":\"Jean\",\"ssot__Id__c\":\"10000001\",\"ssot__LastName__c\":\"Johnson\",\"ssot__SalesOrder__dlm\":[{\"ssot__PurchaseOrderDate__c\":\"2023-07-26T07:37:57.927Z\",\"ssot__Id__c\":\"100002\",\"ssot__SoldToCustomerId__c\":\"10000001\",\"ssot__TotalProductAmount__c\":557.000000000000000000},{\"ssot__PurchaseOrderDate__c\":\"2023-07-26T19:52:26.525Z\",\"ssot__Id__c\":\"100001\",\"ssot__SoldToCustomerId__c\":\"10000001\",\"ssot__TotalProductAmount__c\":192.000000000000000000},{\"ssot__PurchaseOrderDate__c\":\"2023-07-06T20:30:18.255Z\",\"ssot__Id__c\":\"100005\",\"ssot__SoldToCustomerId__c\":\"10000001\",\"ssot__TotalProductAmount__c\":590.000000000000000000}]}]}]}"
    }
  ],
  "done": true
}
```
