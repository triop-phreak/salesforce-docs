---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf17f13b4b8c3b2b96d79c64f9d0cbf1fd02467339cf58cb48cf7e50cb5d24b3
title: InternalOrganizationUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_internalorganizationunit.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_internalorganizationunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c3bf176005620884350b2fd15ffc5a501e66d62afd0bfef1c5619e0e1c63358
products:
  - Consumer Goods
---
# InternalOrganizationUnit

Represents an organization that an Employee belongs to. In API version 49.0 and later, this object supports reports, criteria-based sharing rules, and history tracking, plus you can exclude individual fields from custom page layouts.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

This field is available in API version 58.0 and later.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### Address

**Type:** address

**Properties:** Filter, Nillable

**Description:** The full address printed on documents created in the mobile app. This includes the house number, street, city, state, country, and postal code for the business unit.

This is a compound field. The individual components are available as Street, City, State, PostalCode, Country, Latitude, Longitude, and GeocodeAccuracy.

This field is available in API version 70.0 and later.

### BusinessUsage

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** This field is available in API version 63.0 and later.

### City

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This field is available in API version 70.0 and later.

### Country

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This field is available in API version 70.0 and later.

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A description of the organization the Employee is working in.

### Email

**Type:** email

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The email address of the business unit.

This field is available in API version 70.0 and later.

### EmailConfiguration

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This field is available in API version 63.0 and later.

### ExternalIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A standardized identifier used to represent the internal organization unit across external systems.

This field is available in API version 70.0 and later.

### Fax

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The fax number printed on the mobile-generated documents.

This field is available in API version 70.0 and later.

### GeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Possible values are:

-   `Address`
-   `Block`
-   `City`
-   `County`
-   `ExtendedZip`
-   `NearAddress`
-   `Neighborhood`
-   `State`
-   `Street`
-   `Unknown`
-   `Zip`
This field is available in API version 70.0 and later.

### IsParentCompany

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** This field is available in API version 60.0 and later.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Latitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** This field is available in API version 70.0 and later.

### Longitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** This field is available in API version 70.0 and later.

### OrganizationCode

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Required. The code of the organization the Employee is working in.

### OrganizationIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This field is available in API version 63.0 and later.

### OrganizationName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the organization the Employee is working in.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the user who currently owns this record. Default value is the user logged in to the API to perform the create operation.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ParentOrganizationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A reference to the parent organization.

This is a relationship field.

**Relationship Name:** ParentOrganization

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### Phone

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The phone number printed on the mobile-generated documents.

This field is available in API version 70.0 and later.

### PostBox

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The post box number of the business unit.

This field is available in API version 70.0 and later.

### PostalCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This field is available in API version 70.0 and later.

### RootTerritoryId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The top-level node of the territory hierarchy for the Internal Organization Unit.

This is a relationship field.

This field is available in API version 70.0 and later.

**Relationship Name:** RootTerritory

**Relationship Type:** Lookup

**Refers To:** Territory2

### State

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This field is available in API version 70.0 and later.

### Street

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This field is available in API version 70.0 and later.

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies whether the record is for an internal or an external organization. This field is available in API version 60.0 and later. Possible values are: EXTERNAL_BUSINESS_UNIT INTERNAL_ORGANIZATION

Possible values are:

-   `EXTERNAL_BUSINESS_UNIT`
-   `INTERNAL_ORGANIZATION`
This field is available in API version 63.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[InternalOrganizationUnitHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[InternalOrganizationUnitOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[InternalOrganizationUnitShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
