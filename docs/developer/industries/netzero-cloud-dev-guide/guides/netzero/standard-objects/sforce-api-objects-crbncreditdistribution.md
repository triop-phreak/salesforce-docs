---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: feac0b689141128cd45264776548adbf31a821b0dd72877d5aa49a75e1373e4f
title: CrbnCreditDistribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-crbncreditdistribution.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-crbncreditdistribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 864f49f0e44220531ba3ac4a8712488f29de5051baba3e6e787484ae75a8f0de
products:
  - Net Zero
---

# CrbnCreditDistribution

Represents a junction between the sustainability credit and carbon credit allocation objects. To offset emissions for carbon credit allocation items, specify the emissions activity on this junction object. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CrbnCrAllocDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when the carbon credit was allocated.

### CrbnCreditAllocId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The carbon credit allocation record that's associated with the carbon credits distribution. This field is a relationship field.
-   **Relationship Name**: CrbnCreditAlloc
-   **Relationship Type**: Lookup
-   **Refers To**: CrbnCreditAlloc

### EmissionsActivityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The emissions activity that's specified to offset emissions at carbon credit allocation items level. This field is a relationship field.
-   **Relationship Name**: EmissionsActivity
-   **Relationship Type**: Lookup
-   **Refers To**: EmissionsActivity

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the carbon credit allocation.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### SustainabilityCreditId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The sustainability credit record that's associated with the carbon credits distribution. This field is a relationship field.
-   **Relationship Name**: SustainabilityCredit
-   **Relationship Type**: Lookup
-   **Refers To**: SustainabilityCredit

### TotalCrbnCrAllocCost

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total cost of the carbon credits that were allocated for all the emissions activities.

### TotalCrbnCrAllocInTco2e

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The total carbon credits that were allocated for all the emissions activities.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [CrbnCreditDistributionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CrbnCreditDistributionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [CrbnCreditDistributionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

