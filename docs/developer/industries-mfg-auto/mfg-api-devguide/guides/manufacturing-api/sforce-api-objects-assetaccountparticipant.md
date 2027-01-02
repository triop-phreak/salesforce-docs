---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6211c507fecb45ce6ce8476c0f125847d0c2207a58a141d96169e89c1a6fdc47
title: AssetAccountParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-assetaccountparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-assetaccountparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8e105263bd342839bbb84d095df56a7064e11bb6d46c530fd4af65e599b42de
products:
  - Manufacturing
---

# AssetAccountParticipant

Represents a junction between the Asset and Account objects describing the association between a participating account and an asset. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The stakeholder account associated with the asset.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### AssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The asset associated with the account.

    This field is a relationship field.

-   **Relationship Name**: Asset
-   **Relationship Type**: Master-detail
-   **Refers To**: Asset (the master object)

### EffectiveEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the association between the stakeholder and the asset ended.

### EffectiveStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when the association between the stakeholder and the asset was initiated.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the association between the stakeholder and the asset is active (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the asset account participant.

### StakeholderRole

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the role of the associated account.
-   **Possible values**:

    -   `Customer`

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the usage type of the asset account participant.
-   **Possible values**:

    -   `Manufacturing`

