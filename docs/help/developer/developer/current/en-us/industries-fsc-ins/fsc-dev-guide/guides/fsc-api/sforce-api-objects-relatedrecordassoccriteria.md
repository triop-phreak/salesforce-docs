---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 978f3a803273be2ad155643938abee2d6b76bcab5fb27ef2e8fba52376277c26
title: RelatedRecordAssocCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-relatedrecordassoccriteria.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-relatedrecordassoccriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6e935469915b03758584cdaf9c828c058c8c115b6ce7effd85e7fd8e5a43d28
products:
  - Financial Services
---

# RelatedRecordAssocCriteria

Defines criteria for automatically linking records like accounts, leads, opportunities, and cases with the branches that work with them. This object is available in API version 52.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

To use this object, you must have the Financial Services Cloud Extension permission set.

## Fields

### AssociationHandlerApexClassId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of a custom Apex class that handles the creation of association records for specific association criteria. (Typically in the user interface you see the class name.) This class must:


    -   Apply to an object that the Record Association Builder doesn't directly support
    -   Implement the fscwmgen.BranchManagement​AssociationHandler interface
    -   Return a list of Branch Unit Related Records
    -   Populate at least the minimum required fields in each Branch Unit Related Record:

        -   BranchUnitId: Represents the current branch unit of the user or contact
        -   BusinessUnitMemberId: The Banker ID of the user or contact
        -   RelatedRecordId: The ID of the custom object to be related
    This field is a relationship field.

- **Relationship Name**: AssociationHandlerApexClass
- **Relationship Type**: Lookup
- **Refers To**: ApexClass

### AssociationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The association type.
- **Possible values**:

  - `BranchManagement`

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A description of the association criteria.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The developer name of the association criteria.

### EventType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The type of reference object event that triggers creation of the association.
- **Possible values**:

  - `Create`
  - `Update`

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Supported languages for the association criteria.

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The master label of the association criteria. This internal label doesn’t get translated.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix of the association criteria.

### PreCondition

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: A formula that, when true, causes a new association to be created.

### ReferenceObject

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The reference object for the association criteria.
- **Possible values**:

  - `Account`
  - `Case`
  - `Contact`
  - `InteractionSummary`
  - `Lead`
  - `Opportunity`
  - Custom objects

### SelectedOwnerField

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A field to use instead of the default Owner ID.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the association criteria.
- **Possible values**:

  - `Active`
  - `Draft`
  - `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RelatedRecordAssocCriteriaChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.
