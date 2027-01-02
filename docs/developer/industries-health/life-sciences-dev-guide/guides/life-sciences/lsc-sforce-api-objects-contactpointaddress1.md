---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 696c2932ecbaf65e4b4168bb83ec4a65ef7dc71cbda45be1388014e5cd5d1ce6
title: Fields on ContactPointAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-contactpointaddress1.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-contactpointaddress1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f43a983b9d9cb67a86ed67e070d9778d6e95eb4ea3ee091a83c98067d27edbd
products:
  - Life Sciences
---

# Fields on ContactPointAddress

Life Sciences Cloud fields extend the standard Contact Point Address object to represent a contact’s billing or shipping address associated with an individual or account. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BrickName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the geography brick associated with the contact point address record.

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the contact point address record.

### FullAddress

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The concatenated address of the contact point address.

  This field is a calculated field.

### GeoGroup1Code

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The first geography group code associated with the contact point address.

### GeoGroup2Code

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The second geography group code associated with the contact point address.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a contact’s address is active for the account (true) or not (false).
- **Default value**: `false`

### IsStateDstrLicenseExempt

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the contact point address is exempt from the requirement for a State Distributor License (SDL).
- **Default value**: `false`

### IsTerrAssignmentExcluded

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a contact’s address is excluded from territory alignment (true) or not (false).
- **Default value**: `false`

### IsValidated

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a contact’s address is validated (true) or not (false).
- **Default value**: `false`

### RelatedContactPointAddressId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The source of this contact point address record.

  This field is a relationship field.

- **Relationship Name**: RelatedContactPointAddress
- **Refers To**: ContactPointAddress

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external system that generated the record.

### WebSiteUrl

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The URL of the website associated with the contact.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ContactPointAddressChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ContactPointAddressHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ContactPointAddressShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.

**See Also**

- [_Object Reference for the Salesforce Platform_: ContactPointAddress](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointaddress.htm)
