---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 471cabf0c3a57d7c166fec4ef0213030d8bcf3f719d373c7293906bb432d36a6
title: Query Data Graph Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-query-api-reference/data-graph/c360a-api-data-graphs-overview.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-data-graphs-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93863150952fedb7b617d4c7d32b8340e504ac167a96722bcf74f55b4b6a9be1
products:
  - Data 360
---
# Query Data Graph Data

The Data Graph API provides a powerful way to query and analyze data from Data 360 data graphs. This API allows you to retrieve metadata about available data graphs and query the data with flexible lookup options.

A data graph combines and transforms normalized table data from data model objects (DMOs) into new, materialized views of your data. Because the data is precalculated, you can make more calls, and queries respond in near real time. Query your precalculated data graphs or retrieve real-time data with a live query. Live queries are longer-latency and have higher-credit consumption in exchange for up-to-date information.

## Prerequisites

- Data Cloud licenses must be provisioned for your org
- Users must have appropriate roles and permissions assigned
- Authentication requires a valid access token

## Metadata Endpoint

- [**GET /api/v1/dataGraph/metadata**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-data-graphs-metadata.md)
  - Retrieves metadata for all accessible data graph objects
  - Returns primary data model objects, related objects, and their fields
  - Supports filtering by specific data graph name

## Data Access Endpoints

- [**GET /api/v1/dataGraph/{dataGraphEntityName}/{id}**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-data-graphs-name-id.md)

  - Retrieves specific records from a data graph by their unique identifier
  - Returns complete record data including all related fields

- [**GET /api/v1/dataGraph/{dataGraphEntityName}?lookupKeys=[]**](c360a-api-v1-data-graphs-lookup.md)
  - Queries data using lookup keys from primary or participating data model objects
  - Supports flexible data retrieval based on various key fields

## Use Projections to Retrieve Specific Fields

Both data access endpoints support projections. By default, queries return the complete data graph with all fields and data model objects (DMOs). Use the `fields` and `filters` parameters to return only fields and records required by your application.

Use projections to reduce data transfer, limit AI agent context, filter records for a specific use case, or alias fields for a downstream application.

Specify each field and filter path from the root DMO. A path can reference a non-root DMO. If a DMO appears in multiple branches of a data graph, use each DMO's complete path to identify its branch.

### Projection Syntax

**Field selection:** Specify fully qualified field paths with dot notation from the root DMO.

```text
fields=[
  UnifiedIndividual.ID,
  UnifiedIndividual.FirstName,
  UnifiedIndividual.Case.CaseNumber
]
```

**Field aliasing:** Rename output fields with the `=` syntax.

```text
fields=[
  UnifiedIndividual.ID=customer_id,
  UnifiedIndividual.FirstName=first_name
]
```

**Record filtering:** Use fully qualified field paths and comparison operators to filter records within DMOs.

```text
filters=[
  UnifiedIndividual.Case.CreatedDate >= '2024-01-01',
  UnifiedIndividual.SalesOrder.Amount > 50000
]
```

**Repeated DMOs:** When the same DMO appears in multiple branches of a data graph, use its complete path.

```text
fields=[
  RootDMO.RelatedDMO.SharedDMO.FieldName,
  RootDMO.AnotherRelatedDMO.SharedDMO.FieldName
]
filters=[
  RootDMO.RelatedDMO.SharedDMO.Status='Open',
  RootDMO.AnotherRelatedDMO.SharedDMO.Status='Closed'
]
```

### Projection Limitations

- Fields must exist in the data graph. Projections filter existing fields; they don't add fields.
- Include the complete parent-child path. You can't skip intermediate DMOs.
- You can't apply a projection on top of another projection.
- Filters apply to individual DMOs. You can't filter a parent DMO based on values in a grandchild DMO.
- Aggregation functions, such as `SUM`, `AVG`, and `COUNT`, aren't supported.
- Results follow the data graph materialization-time sort order. Custom ordering isn't supported.

### Projection Examples

This lookup-key request returns customer contact information and cases created after 2024-01-01.

```http
GET https://{TSE}.360a.salesforce.com/api/v1/dataGraph/UnifiedIndividual_DG?lookupKeys=[UnifiedIndividual__dlm.ID__c=100005]&fields=[UnifiedIndividual.ID,UnifiedIndividual.FirstName,UnifiedIndividual.ContactPointEmail.EmailAddress,UnifiedIndividual.Case.CaseNumber,UnifiedIndividual.Case.Status,UnifiedIndividual.Case.CreatedDate]&filters=[UnifiedIndividual.Case.CreatedDate>='2024-01-01']
```

This lookup-key request returns orders over $50,000 with a `PaymentMethod` value of `COD`.

```http
GET https://{TSE}.360a.salesforce.com/api/v1/dataGraph/UnifiedIndividual_DG?lookupKeys=[UnifiedIndividual__dlm.ID__c=100005]&fields=[UnifiedIndividual.ID,UnifiedIndividual.SalesOrder.OrderId,UnifiedIndividual.SalesOrder.Amount,UnifiedIndividual.SalesOrder.PaymentMethod]&filters=[UnifiedIndividual.SalesOrder.Amount>50000,UnifiedIndividual.SalesOrder.PaymentMethod='COD']
```

This lookup-key request aliases fields to match a downstream application's schema.

```http
GET https://{TSE}.360a.salesforce.com/api/v1/dataGraph/UnifiedIndividual_DG?lookupKeys=[UnifiedIndividual__dlm.ID__c=100005]&fields=[UnifiedIndividual.ID=customer_id,UnifiedIndividual.FirstName=first_name,UnifiedIndividual.LastName=last_name,UnifiedIndividual.ContactPointEmail.EmailAddress=email]
```

## Additional Resources

- [_Salesforce Help_: Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&type=5)
- [User Roles and Permission Sets in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Getting Started with Data Cloud API](https://developer.salesforce.com/docs/data/data-cloud-ref/guide/c360a-getting-started-with-cdp.html)
- [Retrieve Metadata](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/metadata/c360a-api-metadata-api.md)
