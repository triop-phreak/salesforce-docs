---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96ebcb8bd4a38332fe876cb67e8eaaf8749f81cfc83fa3bf61a18d3cff35e690
title: Regulation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-regulation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86a003616ead3e39034f188b6d6991be09aef5d13c40d76ebf634d2f49f25f05
products:
  - Industry Solutions
---

# Regulation

Represents the information on laws and regulations as specified by the regulatory agencies and authorities. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comments

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Additional comments about the regulation.

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the regulation.

### ExternalIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The source ID of the regulation in an external system.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name for the record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who created the record.

  This field is a relationship field.

- **Relationship Name**: Owner
- **Refers To**: User

### ReferenceDocumentList

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The links to official texts and relevant documents, such as regulatory texts, guidance documents, interpretations or official communications from regulatory authorities.

### RegulationManagerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The individual within the organization responsible for and associated with the regulation.

  This field is a polymorphic relationship field.

- **Relationship Name**: RegulationManager
- **Refers To**: Contact, User

### ReferenceDocumentList

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The URLs to the supporting document for the regulation.

### RegulatoryAuthorityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The regulatory authority associated with the regulation.

  This field is a relationship field.

- **Relationship Name**: RegulatoryAuthority
- **Refers To**: RegulatoryAuthority

### Scope

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the areas or domains covered by the regulation, including securities, banking, and data privacy.
- **Possible values**:

  - `Automobile`
  - `Banking & Finance`
  - `Equity Market`
  - `Healthcare`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RegulationChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [RegulationFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [RegulationHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.


- [RegulationShare](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
