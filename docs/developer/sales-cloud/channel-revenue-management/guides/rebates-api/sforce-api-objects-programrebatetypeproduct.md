---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e9b23eddf69af5e3ef8921d8c742e1a3fc3b42fa69f00af5537a4e15c87df94
title: ProgramRebateTypeProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-programrebatetypeproduct.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-programrebatetypeproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e6f6959e20ed40d739451cfb964af2a8106ebc0af3faabd10bc2766a828181f
products:
  - Sales Cloud
---

# ProgramRebateTypeProduct

Represents a junction between a program rebate type and a product. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product associated with the record.

    This is a relationship field.

-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProgramRebateTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The program rebate type associated with the product.

    This is a relationship field.

-   **Relationship Name**: ProgramRebateType
-   **Relationship Type**: Lookup
-   **Refers To**: ProgramRebateType

