---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64a3f2beae5ef7920436f20a1e9d0b0597327618b5044f2b13c1561b2ece7801
title: AgentQltyEvalFormCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-agentqltyevalformcriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agentqltyevalformcriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab2ee4cb833a3d296a8f0ae1eaf46a44d5ae12f68c90b461c6e7981d3baad3f7
products:
  - Salesforce Platform
---

# AgentQltyEvalFormCriteria

Defines a named rule with evaluation criteria and priority settings to map incoming interactions to the appropriate evaluation form.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, you must be assigned QualityManagementEnabled org perm.

## Fields

### CriteriaType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Logic to evaluate the conditions in the criterion.
- **Possible values:**
  - **And** — And
  - **CustomLogic** — CustomLogic
  - **Or** — Or

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Brief, human-readable summary to describe the purpose or scope of this criteria.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Unique API name of the agent quality evaluation form criteria.

### LogicalExpression

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Custom boolean expression that combines conditions by their `SequenceNumber`. Required only if the criteria type is set to `CustomLogic`.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the agent quality evaluation form criteria.

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Determines the evaluation sequence if an interaction matches multiple criteria. Lower numerical values indicate higher priority. For example, priority `1` takes precedence over priority `5`.

### RelatedFormId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** OmniProcess evaluation form automatically assigned to the interaction when the criterion matches.

This field is a relationship field.
- **Relationship name:** RelatedForm
- **Relationship type:** relationship
- **Refers to:** OmniProcess

## Usage

Each named rule includes criteria specifying the interaction channel, the evaluation form to use, and the conditions required for the criteria to apply. When an interaction matches multiple criteria, the `Priority` field determines which evaluation form is applied. You can define exactly one criterion as the default fallback for interactions that don't match any defined criteria.

