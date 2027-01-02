---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 445c86d5a0d2df68ee2d62722a1add1b4710d176b46f0157171de68f951bbe9d
title: RegulationClause
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-regulationclause.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulationclause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24479eab4e8e7ae18dac4e5ca6faa5df50da648c4e9e257dbb539926f2fcb897
products:
  - Industry Solutions
---

# RegulationClause

Represents the information related to a regulation or law outlining specific requirements or sections. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comments

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Notes or observations about the regulation clause.

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the regulation clause.

### ExternalIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The source ID of the regulation clause in an external system.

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

### ParentRegulationClauseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent regulation clause associated with the regulation clause.

  This field is a relationship field.

- **Relationship Name**: ParentRegulationClause
- **Refers To**: RegulationClause

### ReferenceDocumentList

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The links to official texts and relevant documents, such as regulatory texts, guidance documents, interpretations or official communications from regulatory authorities.

### RegulationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Specifies the regulation associated with the regulation clause.

  This field is a relationship field.

- **Relationship Name**: Regulation
- **Relationship Type**: Master-detail
- **Refers To**: Regulation (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RegulationClauseChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [RegulationClauseFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [RegulationClauseHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
