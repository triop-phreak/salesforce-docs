---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3c9c4b8a742f1ffd7f06fd14d028de01b0e072da3f343bf551887c36ca09a42
title: PrvdVstSmplLmtTransaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-prvdvstsmpllmttransaction.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-prvdvstsmpllmttransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47e854c8f6cac16c84508bdef20ee2604f43bac0e615b8799d988e55676e1d9e
products:
  - Life Sciences
---

# PrvdVstSmplLmtTransaction

Represents samples or sample shipment requests captured in a visit. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO currency code associated with the currency values in the provider visit sample limit transaction.
- **Default value**: `USD`
- **Possible values**:

  - `USD`—U.S. Dollar

### IsRollback

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the record is a rollback transaction.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the provider visit sample limit transaction.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner or creator of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProviderSampleLimitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Required. The sample limit related to this transaction.

  This field is a relationship field.

- **Relationship Name**: ProviderSampleLimit
- **Refers To**: ProviderSampleLimit

### ProviderVisitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. Related call record.

  This field is a relationship field.

- **Relationship Name**: ProviderVisit
- **Refers To**: ProviderVisit

### RelatedTransactionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Reference to the original sample limit transaction.

  This field is a relationship field.

- **Relationship Name**: RelatedTransaction
- **Refers To**: PrvdVstSmplLmtTransaction

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external source system from which the record was imported.

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. Indicates the status of the transaction.
- **Possible values**:

  - `Failed`
  - `New`
  - `Pending`
  - `Success`

### TransactionInfo

- **Type**: textarea
- **Properties**: Create, Update
- **Description**: Required. This information is used to create sample limit events and updates to sample limit records.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PrvdVstSmplLmtTransactionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PrvdVstSmplLmtTransactionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PrvdVstSmplLmtTransactionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
