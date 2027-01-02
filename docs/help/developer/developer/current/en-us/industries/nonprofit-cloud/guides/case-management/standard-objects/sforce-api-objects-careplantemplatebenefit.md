---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f31a1bb6ecc590cb04a130a3c21813de0eef81c5377b00b30aa3a08001745ad8
title: CarePlanTemplateBenefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/standard-objects/sforce-api-objects-careplantemplatebenefit.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-careplantemplatebenefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab7f5d927628230c00caf7f6890c6684a12d338fb6b7a9a5cb65981586ffe936
products:
  - Public Sector
---



# CarePlanTemplateBenefit

Represents a junction between a care plan template and a benefit. This object stores the benefit details of a care plan. This object is available in API version 55.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the care plan template benefit record.

  This is a relationship field.

- **Relationship Name**: Benefit
- **Relationship Type**: Lookup
- **Refers To**: Benefit

### CarePlanTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The care plan template associated with the care plan template benefit.

  This is a relationship field.

- **Relationship Name**: CarePlanTemplate
- **Relationship Type**: Master-Detail
- **Refers To**: CarePlanTemplate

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
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the care plan template benefit record.

### Priority

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the priority of the care plan template benefit.
- **Possible values**:

  - `High`
  - `Low`
  - `Medium`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CarePlanTemplateBenefitChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [CarePlanTemplateBenefitFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [CarePlanTemplateBenefitHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [CarePlanTemplateBenefitOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [CarePlanTemplateBenefitShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
