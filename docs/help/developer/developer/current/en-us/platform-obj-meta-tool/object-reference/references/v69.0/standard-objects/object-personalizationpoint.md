---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2e5666243ec4c4de30ed686ee8ff502945682ee1f9610d84df94d292059af01
title: PersonalizationPoint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-personalizationpoint.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationpoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fc32dfec99c72ec90045e22b95e907e750599260a06d9715d699f557c32819e
products:
  - Salesforce Platform
---
# PersonalizationPoint

Represents a specific touch point in an experience where a personalization decision can be made. It connects a data space, profile data graph, personalization type, and response template to deliver personalized content at that time in a customer journey.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AbnExperimentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Relationship name:** AbnExperiment
- **Relationship type:** relationship
- **Refers to:** [AbnExperiment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperiment.html)

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier that refers to the data space where a personalization point's resources originate. This is a required field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Text description of the personalization point. This is an optional field.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** System or user-generated API name for the personalization point. This is a required field.

### IsAuthenticationRequired

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 62.0
- **Default value:** false

### MaxItemsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Indicates the maximum number of recommendations to return.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The text label that identifies the personalization point.

### PersonalizationPointDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersonalizationPointDef
- **Relationship type:** relationship
- **Refers to:** PersonalizationPointDef

### PersonalizationSchemaEnum

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** Picklist value that indicates the type of personalization schema, which is related to where a personalization decision is created. The accepted values are

- DecisionDefined
- ExperienceVariation
- FlowPath

### PersonalizationSchemaId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier that refers to the schema that’s related to the personalization point.
- **Relationship name:** PersonalizationSchema
- **Relationship type:** relationship
- **Refers to:** [PersonalizationSchema](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationschema.html)

### ProfileDataGraphId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ProfileDataGraph
- **Relationship type:** relationship
- **Refers to:** DataGraph

### RootPersonalizationPoint

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Source

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### SourceRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Relationship name:** SourceRecord
- **Relationship type:** polymorphic
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [FlowRecordElement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordelement.html), [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort

## Usage

Use this object to define a specific touch point in an experience where personalization decisions can be made. For example, a personalization point can be an banner on a webpage. After setting up data space, profile data graph, personalization type, and schema, you can add decisions and targeting rules to the personalization point to tailor the user experience.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PersonalizationPointChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [PersonalizationPointFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PersonalizationPointHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PersonalizationPointOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PersonalizationPointShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

