---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fe4f110aa073a9a234d8ede69b1abaabf58d3e516eb8a5eb5ab9760acc29c07
title: HealthcareProviderService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-healthcareproviderservice.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-healthcareproviderservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95cd11eb6d16c9eafdc2cbccb8ce1ed6fb68ca51b03bce4494517e4d1e15419a
products:
  - Life Sciences
---

# HealthcareProviderService

Represents a junction object between a HealthcareService and a HealthcareProvider or HealthcareFacility or HealthcarePractitionerFacility. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareServiceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required.

    The ID of the healthcare service that is offered.

    This field is a relationship field.

-   **Relationship Name**: CareService
-   **Relationship Type**: Lookup
-   **Refers To**: CareService

### EffectiveFrom

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date the Healthcare Provider or Healthcare Facility or Healthcare Practitioner Facility began offering this service.

### EffectiveTo

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date the Healthcare Provider or Healthcare Facility or Healthcare Practitioner Facility stopped offering this service.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this offering is active (`true`) or not active (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and` LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of this association between a Healthcare Service and a Healthcare Provider or Healthcare Facility or Healthcare Practitioner Facility.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required.

    The ID of the Healthcare Provider or Healthcare Facility or Healthcare Practitioner Facility that offers this service.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Provider
-   **Relationship Type**: Lookup
-   **Refers To**: HealthcareFacility, HealthcarePractitionerFacility, HealthcareProvider

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [HealthcareProviderServiceHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [HealthcareProviderServiceOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [HealthcareProviderServiceShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

