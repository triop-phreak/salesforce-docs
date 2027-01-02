---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90ed62da74a27175b1c9cdb62b4ec9dfffc6b548d9e4921d0a277abb3288d217
title: AccountServicePreference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-accountservicepreference.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-accountservicepreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 702253a42db7687f34e989c734cc091b26bd32194ae28e52e9fb4ebeb93fcc3b
products:
  - Health
---

# AccountServicePreference

Represents the preferences an account has for the services they receive. In Home Health, this object represents the preferences that a patient has for the health workers assigned to their visits. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: Lookup
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The patient whose preference is being recorded.
-   **Relationship Name**: Account
-   **Refers To**: Account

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

### PreferenceId

-   **Type**: Polymorphic lookup
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Preference that the patient has about their health worker. This preference may be a skill or trait, or a specific person that they want to avoid or be assigned to their visit.
-   **Relationship Name**: Preference
-   **Refers To**:

    -   ServiceResource
    -   Skill

### PreferenceOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The order of the preference selected by the patient.

    This field is available in API version 61.0 and later.


### PreferenceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of preferences that’s recorded.
-   **Possible values**:

    -   `Skill`

### ServiceContextId

-   **Type**: Lookup
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References the work type that this preference is valid for. For instance, a patient may have a certain preference that only applies to physiotherapy and another preference that only applies to wound management.
-   **Relationship Name**: ServiceContext
-   **Refers To**: WorkType

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the feature that the created record is applicable for.
-   **Possible values**:

    -   `HomeHealth`—Home Health

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AccountServicePreferenceChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [AccountServicePreferenceFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [AccountServicePreferenceHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

