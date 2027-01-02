---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a21d5438fd12e2b1c6ed16d407528f108af25544e6e6927bed0a414b5bf4d7e7
title: BriefcaseRuleFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-briefcaserulefilter.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-briefcaserulefilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b54099c905aac9c1c8be4416efdab38cbeb9c58672e62632c4ba5c5e62e7eed
products:
  - Salesforce Platform
---
# BriefcaseRuleFilter

Represents a filter criteria for a briefcase rule.

## Version

Introduced in API version 50.0.

## Special Access Rules
- This object is read-only.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### BriefcaseRuleId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the briefcase rule.
- **Relationship name:** BriefcaseRule
- **Relationship type:** masterdetail
- **Refers to:** [BriefcaseRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-briefcaserule.html)

### FilterOperator

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. The comparison operator for this rule filter.
- **Possible values:**
  - **d** — d — Ends with
  - **e** — e — Equals
  - **g** — g — Greater than
  - **h** — h — Greater than or equal
  - **i** — i — Like
  - **l** — l — Less than
  - **m** — m — Less than or equal
  - **s** — s — Starts with

### FilterSeqNumber

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Required. The filter number. When you apply multiple filters, the filters are numbered sequentially, 1, 2, 3, and so on.

### FilterValue

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The value for the field and criteria. For example, `true` or `false` for a boolean field whose criteria or filter operator is Equals. Capitalization matters with date filter operators. Be sure to specify date literals in uppercase. Some valid date literals include TODAY, YESTERDAY and TOMORROW.

### TargetEntityField

- **Type:** picklist
- **Properties:** Restricted picklist
- **Description:** Required. The field to filter by. Compound fields and encrypted fields aren’t supported. Label is **Field**.

