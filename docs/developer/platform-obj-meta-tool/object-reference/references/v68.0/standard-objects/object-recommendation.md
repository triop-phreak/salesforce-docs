---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f93f0300a01e9a3f9ca06e148ed0cd10649cc29c37a821aeeef9515f0a65a92
title: Recommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-recommendation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92f4897ad40b1e74a2b93a30ad3b47fd8af59214113b3de99d1e2887fb68f7d0
products:
  - Salesforce Platform
---
# Recommendation

Represents the recommendations surfaced as offers and actions for Einstein Next Best Action.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- You must have the Modify All Data or Manage Next Best Action Recommendations user permission to create and edit recommendations.

## Fields

### AcceptanceLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label that appears as the accept option on the surfaced recommendation. Maximum size is 80 characters.

### ActionReference

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Flow referenced for this recommendation. Label is **Action**.

### AiModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Relationship name:** AiModel
- **Relationship type:** relationship
- **Refers to:** AIModel

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Text description of the recommendation. Maximum size is 255 characters.

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** Stores an identifier for the recommendation source, such as product, so Einstein can group all responses for a given recommendation.

### ImageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Image referenced by this recommendation. Label is **Image**.

This is a relationship field.
- **Relationship name:** Image
- **Relationship type:** relationship
- **Refers to:** [ContentAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentasset.html)

### IsActionActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the flow referenced in the Action field is active (true) or not (false). Read only.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the recommendation. Maximum size is 80 characters.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Experience Cloud site associated with the recommendation (if applicable).
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### RecommendationKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Track responses to a recommendation when it doesn’t have an ID. Maximum size is 255 characters.

### RecommendationMode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 47.0

### RecommendationScore

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 47.0

### RejectionLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label that appears as the reject option on the surfaced recommendation. Maximum size is 80 characters.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [RecommendationChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

