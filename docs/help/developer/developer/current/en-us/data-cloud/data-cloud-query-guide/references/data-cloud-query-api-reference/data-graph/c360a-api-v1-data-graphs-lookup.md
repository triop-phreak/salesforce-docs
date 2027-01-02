---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2beaac1b659be88efd47186188d714495692fac4f9b70aa419acd6b50794bba
title: Get Data Graph Data with Lookup Keys
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-query-api-reference/data-graph/c360a-api-v1-data-graphs-lookup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-data-graphs-lookup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fb0e63deac806a64dc6c4d45c2521e28becd8ba0c1de994c88274e055429cf8
products:
  - Data 360
---
# Get Data Graph Data with Lookup Keys

Queries data from a specific data graph using lookup keys. This endpoint allows you to retrieve records based on primary keys or lookup keys from any participating data model object (DMO).

A single request can return one or more data graph records. The result count depends on the lookup criteria and the number of unified records that match the provided lookup keys.

## Syntax

- **HTTP Method**: GET
- **Availability**: Data 360 v1.0, Salesforce v51.0
- **Format**: REST
- **URI**: `/api/v1/dataGraph/{dataGraphEntityName}?lookupKeys=[]&live=true/false&fields=[]&filters=[]`

## Path Parameters

| Parameter           | Type   | Description                                                                     |
| ------------------- | ------ | ------------------------------------------------------------------------------- |
| dataGraphEntityName | string | Required. The unique identifier of the data graph. Example: `individual_eng_dg` |

## Query Parameters

| Parameter  | Type    | Description                                                                                                                                        |
| ---------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| lookupKeys | string  | Required. The lookup key in the format `[DMO__dlm.field__c=value]`. Example: `[UnifiedLinkssotIndividualIr1__dlm.SourceRecordId__c=10000001]`      |
| live       | boolean | Retrieves the latest data graph data based on the underlying DMOs and CIOs if set to true. Retrieves the precalculated data graph data by default. |
| fields     | string  | Comma-separated list of fully qualified field paths to include in the response. Optional: Alias fields with `originalPath=aliasName`.              |
| filters    | string  | Comma-separated list of filter expressions using comparison operators (=, >=, <=, >, <). Example: `[DMO.Field >= 'value']`.                        |

Note
**note:** You can pass multiple lookup keys in a single request. When multiple lookup keys are provided, the query only returns records that satisfy all specified lookup criteria. When using contact-based lookup, only one contact key (either an email address or a phone number) is supported per request.

### Search Types

The root DMO is the primary DMO that anchors a data graph. All other DMOs in the data graph are non-root DMOs.

For real-time data graphs, search supports primary keys and key qualifiers. You can also search real-time data graphs by phone number or email address. Non-primary key lookups and cross-table searches aren't supported.

For standard data graphs, you can query with values from DMOs included in the data graph. Use these search patterns:

1. Search the root DMO by primary key and key qualifier.
2. Search non-root DMOs by primary key and key qualifier.
3. Search root or non-root DMOs by secondary key. When a lookup key matches multiple unified records, the response includes multiple data graph records.

| Search Scenario | Primary Key                               | Primary Key and Key Qualifier                                                      | Non-primary Key Fields                                              |
| --------------- | ----------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Root DMO        | `[primaryDMO__dlm.PrimaryKeyField=value]` | `[primaryDMO__dlm.PrimaryKeyField=value, primaryDMO__dlm.keyQualifierField=value]` | `[primaryDMO__dlm.anyField=value, primaryDMO__dlm.anyField2=value]` |
| Non-root DMO    | `[otherDMO__dlm.PrimaryKeyField=value]`   | `[otherDMO__dlm.PrimaryKeyField=value, otherDMO__dlm.keyQualifierField=value]`     | `[otherDMO__dlm.anyField=value]`                                    |

To help build lookup keys, use the `GET /dataGraph/metadata?entityName={DataGraphName}` API to explore a data graph schema and retrieve the full DMO and field definitions.

## Header Parameters

| Parameter | Type   | Description                               |
| --------- | ------ | ----------------------------------------- |
| dataspace | string | The dataspace that the query executes in. |

## Retrieve Specific Fields with Projections

For projection syntax, limitations, and examples, see [Use Projections to Retrieve Specific Fields](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-data-graphs-overview.md#use-projections-to-retrieve-specific-fields).

## Response Structure

The response includes:

- `data`: Array of objects containing the requested data. Multiple data graph records are returned if the lookup criteria match more than one unified record.
- `done`: Boolean indicating if all results have been returned

## Examples

### Primary Key Example

This example shows the data graph `UnifiedIndividual_DG` queried using the field `SourceRecordIdc=10000001` on the related object `UnifiedLinkssotIndividualIr1dlm`. The request to query the data graph is made using these elements:

- DMO: UnifiedLinkssotIndividualIr1
- Primary Key name: SourceRecordId
- Primary Key value: 10000001

**Request**

```http
GET https://{TSE}.360a.salesforce.com/api/v1/dataGraph/UnifiedIndividual_DG?lookupKeys=[UnifiedLinkssotIndividualIr1__dlm.SourceRecordId__c=10000001]
```

**Response**

```json
{
  "data": [
    {
      "json_blob__c": "{\"ssot__Id__c\":\"eabf8b8a0ec83c3aea36ac8359b65f97\",\"UnifiedLinkssotIndividualIr1__dlm\":[{\"SourceRecordId__c\":\"10000001\",\"UnifiedRecordId__c\":\"eabf8b8a0ec83c3aea36ac8359b65f97\",\"ssot__Individual__dlm\":[{\"ssot__FirstName__c\":\"Jean\",\"ssot__Id__c\":\"10000001\",\"ssot__LastName__c\":\"Johnson\",\"ssot__SalesOrder__dlm\":[{\"ssot__PurchaseOrderDate__c\":\"2023-07-26T07:37:57.927Z\",\"ssot__Id__c\":\"100002\",\"ssot__SoldToCustomerId__c\":\"10000001\",\"ssot__TotalProductAmount__c\":557.000000000000000000},{\"ssot__PurchaseOrderDate__c\":\"2023-07-26T19:52:26.525Z\",\"ssot__Id__c\":\"100001\",\"ssot__SoldToCustomerId__c\":\"10000001\",\"ssot__TotalProductAmount__c\":192.000000000000000000},{\"ssot__PurchaseOrderDate__c\":\"2023-07-06T20:30:18.255Z\",\"ssot__Id__c\":\"100005\",\"ssot__SoldToCustomerId__c\":\"10000001\",\"ssot__TotalProductAmount__c\":590.000000000000000000}]}]}]}"
    }
  ],
  "done": true
}
```

### Primary Key and Key Qualifier Example

This example shows the data graph `Individual_DG` queried using the field `SourceRecordIdc=10000001` on the related object `LinkssotIndividualIr1dlm` with the key qualifier `kq_id__c=123`. The request to query the data graph is made using these elements:

- DMO: LinkssotIndividualIr1
- Primary Key name: SourceRecordId
- Primary Key value: 10000001
- Key Qualifier ID: 123

**Request**

```http
GET https://{TSE}.360a.salesforce.com/api/v1/dataGraph/Individual_DG?lookupKeys=[LinkssotIndividualIr1__dlm.SourceRecordId__c=10000001]
```

**Response**

```json
{
  "data": [
    {
      "json_blob__c": "{\"ssot__Id__c\":\"eabf8b8a0ec83c3aea36ac8359b65f97\",\"LinkssotIndividualIr1__dlm\":[{\"SourceRecordId__c\":\"10000001\",\"RecordId__c\":\"eabf8b8a0ec83c3aea36ac8359b65f97\",\"ssot__Individual__dlm\":[{\"ssot__FirstName__c\":\"Jean\",\"ssot__Id__c\":\"10000001\",\"ssot__LastName__c\":\"Johnson\",\"ssot__SalesOrder__dlm\":[{\"ssot__PurchaseOrderDate__c\":\"2023-07-26T07:37:57.927Z\",\"ssot__Id__c\":\"100002\",\"ssot__SoldToCustomerId__c\":\"10000001\",\"ssot__TotalProductAmount__c\":557.000000000000000000},{\"ssot__PurchaseOrderDate__c\":\"2023-07-26T19:52:26.525Z\",\"ssot__Id__c\":\"100001\",\"ssot__SoldToCustomerId__c\":\"10000001\",\"ssot__TotalProductAmount__c\":192.000000000000000000},{\"ssot__PurchaseOrderDate__c\":\"2023-07-06T20:30:18.255Z\",\"ssot__Id__c\":\"100005\",\"ssot__SoldToCustomerId__c\":\"10000001\",\"ssot__TotalProductAmount__c\":590.000000000000000000}]}]}]}"
    }
  ],
  "done": true
}
```
