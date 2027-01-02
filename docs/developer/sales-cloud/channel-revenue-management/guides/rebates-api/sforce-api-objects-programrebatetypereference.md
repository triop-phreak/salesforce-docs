---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb33a4379b2c67051cf7cb2581b22278f2411358abff3a6a769c3524cf4a48db
title: ProgramRebateTypeReference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-programrebatetypereference.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-programrebatetypereference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 724c9f1a68c9bbfa048f623f17edc14b31632e5f21125cb1793bb68094ee6341
products:
  - Sales Cloud
---

# ProgramRebateTypeReference

Represents the association between the contract, opportunity, or any eligible standard or custom object, and rebate type. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ProgramRebateTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The program rebate type associated with the record.

    This is a relationship field.

-   **Relationship Name**: ProgramRebateType
-   **Relationship Type**: Lookup
-   **Refers To**: ProgramRebateType

### ProgramRebateTypeSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The source program rebate type associated to the contract, opportunity, or quote, or any other eligible standard or custom object.

    This is a relationship field.

-   **Relationship Name**: ProgramRebateTypeSrc
-   **Relationship Type**: Lookup
-   **Refers To**: ProgramRebateType

### ReferenceObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The contract, opportunity, quote, or any other eligible standard or custom object associated with the program rebate type.

    This is a polymorphic relationship field.

-   **Relationship Name**: ReferenceObject
-   **Relationship Type**: Lookup
-   **Refers To**: Contract, Opportunity, Order, SalesAgreement

