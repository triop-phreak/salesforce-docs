---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2bd959a718e6e8f90e198e56084706c1daa0b6c23f129a3dbd9f76848523962
title: SalesAIScoreCycle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesaiscorecycle.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesaiscorecycle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d3b1165e68f8a9c78c7ab5b1c89eb1ca50df90c42bc19d5ac6396e139dfe96a
products:
  - Salesforce Platform
---
# SalesAIScoreCycle

Represents the cycle type and ID used to score records.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To see score cycle information, users need a Sales Cloud Einstein license with the View Scoring Model Factors permission enabled. The permission isn’t enabled by default. As of the Spring ’20 release, Pardot and Sales Engagement users no longer have access to this object.

## Fields

### CycleType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The cycle used to create scores on opportunity records can be one of two types.
- **Possible values:**
  - **OpportunityScoreModeling** — OpportunityScoreModeling — Provides model factors, which Sales Cloud Einstein uses to build a scoring model.
  - **OpportunityScoreScoring** — OpportunityScoreScoring — Provides scores and key factors to individual records, which are based on Sales Cloud Einstein’s scoring model.

  **note:** When the value `OpportunityScoreModeling` is returned, use the Sales AI Score Model Factor object to get information about the model factors.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The ID of the cycle. Currently, the name is a system-generated unique value.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

