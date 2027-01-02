---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcf7afe2654e4a86cad0ddce3ecf0f065d1daf7301cd64b5569e75912181479d
title: AgentQltyEvalFormCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-agentqltyevalformcondition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agentqltyevalformcondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7398b37e4805865f32d51b7f4964164973fe8122f7eca2732e6d0fe762cc1697
products:
  - Salesforce Platform
---

# AgentQltyEvalFormCondition

Defines a single condition in a quality evaluation criterion. Each condition evaluates an interaction attribute such as the assigned queue, agent skill, or contact reason against expected values.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, you must be assigned QualityManagementEnabled org perm.

## Fields

### AgentQltyEvalFormCriteriaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the associated agent quality evaluation form criteria.

This field is a relationship field.
- **Relationship name:** AgentQltyEvalFormCriteria
- **Relationship type:** masterdetail
- **Refers to:** [AgentQltyEvalFormCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agentqltyevalformcriteria.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the agent quality evaluation form condition.

### Operator

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Operator used for the evaluation form condition to compare interaction attributes against expected values.
- **Possible values:**
  - **Equals** — Equals
  - **EqualsAll** — EqualsAll

### SequenceNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Order position in the evaluation form criteria. Referenced when the `CriteriaType` field is set to `CustomLogic`.

### SourceField

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Interaction attribute to evaluate. For example, specify `Queue` to evaluate the routing queue.

### Value

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The expected value or set of values used to evaluate the interaction attribute, based on `ConditionType`.

- Single-Value Operators: Accepts a single string
- Multi-Value Operators: Accepts a semicolon-delimited string of values

