---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a45761002f15eb8d6b23fa9b33bdd2d8c8cc254fea9fab26a9d5d8efe980986
title: RepossessionActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-repossessionactivity.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d73fe3269179fb98f2171ca7d5f5590233ebbbd77de56edc4c1803591b2f8b6
products:
  - Automotive
---

# RepossessionActivity

Represents an activity or event logged during a repossession, such as a site visit, phone call, or tow initiation. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Comments`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The additional details regarding the repossession activity.

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the repossession activity.

### `GeoLocation`

-   **Type**: location
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The latitude and longitude coordinates of the location where the activity was logged, for verifying field presence.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The identifier for the repossession activity record.

### `RepossessionId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The repossession record associated with the repossession activity record. This field is a relationship field.
-   **Relationship Name**: Repossession
-   **Relationship Type**: Lookup
-   **Refers To**: Repossession

### `RepossessionItemId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The repossession item record associated with the repossession activity record. This field is a relationship field.
-   **Relationship Name**: RepossessionItem
-   **Relationship Type**: Lookup
-   **Refers To**: RepossessionItem

### `Timestamp`

-   **Type**: dateTime
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The precise timestamp when the repossession activity occurred, essential for time-sensitive legal tracking.

### `Type`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The nature of the repossession activity being logged, such as site visit, phone call, or tow initiation. Possible values are: `Site Visit`, `Phone Call`, `Tow Initiated`, or `Condition Report`.

### `UserId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user record associated with the repossession activity record, who performed or recorded the activity. This field is a relationship field.
-   **Relationship Name**: User
-   **Relationship Type**: Lookup
-   **Refers To**: User

### `UserRole`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The functional role of the person performing the repossession activity at the time of entry. Possible values are: `Recovery Agent`, `Collections Specialist`, or `Third-party Vendor`.

