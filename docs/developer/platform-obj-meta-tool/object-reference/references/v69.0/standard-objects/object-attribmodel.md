---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3647f7cc2f09c00e91a3725e4498f13394536af8d3d4b819754b3a5c288dc5d1
title: AttribModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attribmodel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9eae6c49f6f0e87ed62784bfb49d9ff799b2af24417729430c9401b4dd01775
products:
  - Salesforce Platform
---

# AttribModel

Represents an attribution model used with Personalization, Attribution, and Campaign Influence, including model weights and touch type.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AttribModelDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AttribModelDef
- **Relationship type:** relationship
- **Refers to:** AttribModelDef

### AttribModelStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates a model’s current status. The default value is `Draft`, and accepted values are
- **Possible values:**
  - **Active** — Active
  - **Draft** — Draft
  - **Inactive** — Inactive

### AttribRecordOutputObjectApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0

### AttribRecordOutputObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** AttribRecordOutputObject
- **Relationship type:** polymorphic
- **Refers to:** MktDataModelObject, MktDataLakeObject

### AttributionModelType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the type of attribution model, which determines which touchpoints to evaluate. The default value is `LastTouch`, and accepted values are
- **Possible values:**
  - **First touch** — First touch
  - **LastTouch** — LastTouch

### AttributionType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

### ContentObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ContentObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

### DailyContentOutputObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** DailyContentOutputObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

### DailyOutputObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** DailyOutputObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier that refers to the data space where a model's resources originate. This is a required field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Text description of the attribution model. Optional.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Auto-generated or user-generated API name for the attribution model. This is a required field.

### ErrorCode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 63.0

### GlobalAttributionWindowDays

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Defines a timeframe for tracking attribution-related engagement. This is a required field.

### IdentityResolutionMode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Defines which identity resolution method to use when tracking engagement activities. Default value is `Individual`, and acceptable values are
- **Possible values:**
  - **Individual** — Individual
  - **Unified** — Unified

### IsRemote

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 65.0
- **Default value:** false

### IsZeroDayLoadRequired

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Defines whether to sync data before the attribution window begins. The default value is `false`.
- **Default value:** false

### LastRefresh

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The timestamp that indicates the last time engagement data was refreshed and evaluated by the model.

### LastSuccessfulRefresh

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The timestamp that indicates the last time the model was successfully refreshed.

### LatestRefreshedStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 63.0
- **Description:** Picklist value that indicates the status of last refresh process. The default value is `None`, and accepted values are
- **Possible values:**
  - **Canceled** — Canceled
  - **Complete** — Complete
  - **Failure** — Failure
  - **None** — None
  - **Processing** — Processing

### ModelContext

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the app or feature in which the attribution model is used. The default value is `Personalization`, and accepted values are
- **Possible values:**
  - **Attribution** — Attribution
  - **CampaignInfluence** — CampaignInfluence
  - **Personalization** — Personalization

### ModelRevision

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A version number that indicates the latest save of the model.

### ModelVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Text label that identifies the attribution model. This is a required field.

### Partner

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** Indicates who's using the model. This field is required if the value of `ModelContext` is `Attribution`.

### ProfileDataGraphId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier that refers to the profile data graph that’s used with the model.
- **Relationship name:** ProfileDataGraph
- **Relationship type:** relationship
- **Refers to:** DataGraph

### ProfileLinkObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ProfileLinkObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

### ScheduledFrequencyMins

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The scheduled frequency (in minutes) at which the attribution model is processed.

### SyncStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Indicates the current status of the attribution model while an action is being performed. The default value is `Processing`, and acceptable values are:
- **Possible values:**
  - **Active** — Active
  - **CreateError** — CreateError
  - **DeleteError** — DeleteError
  - **Deleting** — Deleting
  - **EditError** — EditError
  - **Processing** — Processing

### Tags

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** User-generated strings that can be used to organize attribution models.

### UnifiedProfileObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** UnifiedProfileObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

## Usage

Use this object to get information about attribution models that are in use with personalization and influence features. For example, you can:

- Retrieve status and error details.
- Identify model settings such as type (first-touch, last-touch).
- Find out when the model was last used, refreshed, or synced.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AttribModelChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AttribModelFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [AttribModelHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AttribModelOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AttribModelShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

