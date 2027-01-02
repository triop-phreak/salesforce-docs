---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48a7b81b2c021e4dfc5f83d28e54aea3637500d9e01593d7d685b170fe6e0bba
title: EnblProgramTaskMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-enblprogramtaskmeasure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enblprogramtaskmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3eb9418d8f6434b5edf74dab9e2d9b0ad353887d843b3c5869a10641a8023ce
products:
  - Salesforce Platform
---
# EnblProgramTaskMeasure

Represents the connection between an Enablement measure and a specific milestone or outcome in an Enablement program.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.

## Fields

### EnablementMeasureDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Enablement measure to use with a milestone or outcome.

This field is a relationship field.
- **Relationship name:** EnablementMeasureDefinition
- **Relationship type:** relationship
- **Refers to:** [EnablementMeasureDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enablementmeasuredefinition.html)

### EnblProgramTaskDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the outcome or milestone that uses the Enablement measure.

This field is a relationship field.

EnblProgramTaskDefinition (the master object)
- **Relationship name:** EnblProgramTaskDefinition
- **Relationship type:** masterdetail
- **Refers to:** [EnblProgramTaskDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enblprogramtaskdefinition.html)

### SequenceNumber

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A number that specifies the order of the Enablement measure when multiple measures are used with one outcome or milestone, starting at 0. For example, in a composite milestone that uses the Percentage function, the measure that provides the numerator value is sequence 0 and the measure that provides the denominator value is sequence 1.

