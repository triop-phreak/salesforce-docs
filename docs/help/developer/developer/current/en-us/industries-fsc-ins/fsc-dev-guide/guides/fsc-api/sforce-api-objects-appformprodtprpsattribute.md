---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aaad6e147acadfcf8dbdc813b9a8bff209750ffa065e8afa030da0bd39132339
title: AppFormProdtPrpsAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-appformprodtprpsattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-appformprodtprpsattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 079f901350b1f721159001632863a86d8cf025ee7eeb4214fc8a932b4386f00b
products:
  - Financial Services
---

# AppFormProdtPrpsAttribute

Represents the attributes and values of an Application Form Product Proposal record. This object is available in API version 62.0 and later. Available with Digital Lending permission set.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AppFormProductProposalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Application form product proposal to which the attribute is associated.

  This field is a relationship field.

- **Relationship Name**: AppFormProductProposal
- **Relationship Type**: Master-detail
- **Refers To**: ApplicationFormProductProposal (the master object)

### AttributeDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The attribute definition id.

  This field is a relationship field.

- **Relationship Name**: AttributeDefinition
- **Refers To**: AttributeDefinition

### AttributeName

- **Type**: string
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: The name of the attribute.

### AttributePicklistValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The Attribute Picklist Value Id.

  This field is a relationship field.

- **Relationship Name**: AttributePicklistValue
- **Refers To**: AttributePicklistValue

### AttributeValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value of the attribute.

### ExternalId

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID that unique references the relationship in an external data source.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AppFormProdtPrpsAttributeChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.
