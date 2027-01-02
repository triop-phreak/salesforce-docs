---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fc7ff63ff700c558576d5084abfdd9adf48b5a6f801c94b8443745d7a3940ed
title: PublicationCtrbAffl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-publicationctrbaffl.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationctrbaffl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3018305ca26c473f069cf2c74bb63a84ed24601b90e5303b0c81ccdfd118d613
products:
  - Education
---



# PublicationCtrbAffl

Represents a junction between a publication contributor and an affiliated organization, capturing the institution or department associated with the contributor for a specific publication. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in Education Cloud or in Life Sciences Cloud with the Life Sciences Cloud for Customer Engagement add-on license and the Life Sciences Customer Engagement managed package.

## Fields

### AffiliationAccountName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The free-text name of the affiliated organization.

### AffiliationInformation

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The contributor's complete affiliation details, including the department, division, institution, city, state or province, and country.

### DepartmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The department related to the publication contributor affiliation.

  This field is a relationship field.

- **Relationship Name**: Department
- **Relationship Type**: Lookup
- **Refers To**: Account

### InstitutionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The institution or organization related to the publication contributor affiliation.

  This field is a relationship field.

- **Relationship Name**: Institution
- **Relationship Type**: Lookup
- **Refers To**: Account

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the publication contributor affiliation.

### PublicationContributorId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The publication contributor related to the publication contributor affiliation.

  This field is a relationship field.

- **Relationship Name**: PublicationContributor
- **Relationship Type**: Master-detail
- **Refers To**: PublicationContributor (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PublicationCtrbAfflChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PublicationCtrbAfflFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PublicationCtrbAfflHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
