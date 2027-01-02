---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed7720af39dae2d1cc47c9ebb92efb999a8744c11189cb83c6224cd72eae2a1d
title: EngagementSignal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-engagementsignal.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34e024166e625e6acdb0140cd481a8a662d9d5f347b8bbc65468c286b6d5bcee
products:
  - Salesforce Platform
---
# EngagementSignal

Represents data about an individual’s engagement action, such as a web click, an email response, or a PDF download.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### CatalogIdFieldId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** CatalogIdField
- **Relationship type:** relationship
- **Refers to:** MktDataModelField

### ContentObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ContentObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. Unique identifier that refers to the data space where the engagement signal originates.

This field is a relationship field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** An optional text description of the engagement signal.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Required. API name for the engagement signal that's system-or user-generated.

### EngagementSignalDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** EngagementSignalDef
- **Relationship type:** relationship
- **Refers to:** EngagementSignalDef

### IsRemote

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 65.0
- **Description:** Indicates if the engagement signal object is owned by a different org in Data 360.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. Text label that identifies the engagement signal.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Picklist value that indicates the current status of the engagement signal.

The default value is `Processing`.
- **Possible values:**
  - **Active** — Active
  - **CreateError** — CreateError — Error
  - **DeleteError** — DeleteError — Error
  - **Deleting** — Deleting
  - **EditError** — EditError — Error
  - **Preparing** — Preparing
  - **Processing** — Processing (default)
- **Default value:** Processing

### TimestampFieldId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** TimestampField
- **Relationship type:** relationship
- **Refers to:** MktDataModelField

### UniqueIdentifierFieldId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** UniqueIdentifierField
- **Relationship type:** relationship
- **Refers to:** MktDataModelField

### UserIdFieldId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** UserIdField
- **Relationship type:** relationship
- **Refers to:** MktDataModelField

## Usage

Use this object to define foundational data for your business objectives and recommendations in Salesforce Personalization. Use mapped data model object (DMO) fields to identify and track an individual’s engagement actions. For example, use data about a web click, an email response, or a PDF download to help achieve your personalization goals.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EngagementSignalHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [EngagementSignalFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

