---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d00201f3af95d08f46b2211e7fc6153d9d753b1f425e4b1ff895ae5ff0fdb2d4
title: CareEpisodeDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-icm-careepisodedetail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-icm-careepisodedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6486fcfd8141933612671a60ab97bc838929679fbae43f9246573b71dbe49ad
products:
  - Health
---

# CareEpisodeDetail

Represents additional information associated with a CareEpisode record. This information may be the referral requests that an episode of care started from or the diagnoses that the episode of care is meant to address. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareEpisodeId

-   **Type**: Master-detail
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent care episode that the detail is associated to.

    This field is a relationship field.

-   **Relationship Name**: CareEpisode
-   **Refers To**: CareEpisode

### DetailRecordId

-   **Type**: Polymorphic lookup
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The detail record that associates additional information to the parent care episode.
-   **Relationship Name**: DetailRecord
-   **Refers To**:

    -   ClinicalServiceRequest (For referral requests)
    -   HealthCondition (For diagnoses)

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of detail represented in the record.
-   **Possible values**:

    -   `diagnosis`—Diagnosis
    -   `referralRequest`—Referral Request

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: Polymophic lookup
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The name of the record owner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**:

    -   Group
    -   User

### Rank

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: When the detail type is a diagnosis, specifies the rank of the recorded diagnosis in the set of diagnoses that’s part of the episode of care.

### RoleCodeId

-   **Type**: Polymorphic lookup
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: When the detail type is a diagnosis, specifies the role of the recorded diagnoses in the episode of care. This value is a system-defined code.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RoleCode
-   **Relationship Type**: Lookup
-   **Refers To**:

    -   CodeSet
    -   CodeSetBundle

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareEpisodeDetailFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareEpisodeDetailHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CareEpisodeDetailShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

