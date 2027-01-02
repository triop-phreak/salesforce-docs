---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8da23c64e152fa8b7ba381fda2f73db9be6495524a430521789a2cbbe413047
title: EnblPgmTaskMeasureProgress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-enblpgmtaskmeasureprogress.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enblpgmtaskmeasureprogress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7cad527a2e5ee422dfc08c4153933381279baafba537b6ef84426188c2cbaad
products:
  - Salesforce Platform
---
# EnblPgmTaskMeasureProgress

Represents a user’s progress through the object and field requirements that an Enablement measure defines for an outcome or milestone in an Enablement program.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- - For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.
- For partner users who take Partner Enablement programs, the Take Partner Enablement Programs permission is required. This permission is enabled by default as part of the Use Partner Enablement Programs permission set, which comes with the Enablement add-on license. Partner Enablement also requires a [supported Partner Relationship Management (PRM) add-on license](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&type=5).

## Fields

### ContributingRecordCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of records that qualify for a user’s progress towards completing an outcome or milestone. To qualify, the activity must meet the criteria that the corresponding Enablement measure defines for specific objects, fields, and field values.

### EnblProgramTaskMeasureId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the record that represents the connection between a specific Enablement measure and a specific milestone or outcome in an Enablement program.

This field is a relationship field.
- **Relationship name:** EnblProgramTaskMeasure
- **Relationship type:** relationship
- **Refers to:** [EnblProgramTaskMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enblprogramtaskmeasure.html)

### EnblProgramTaskProgressId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the record that represents the progress through the milestone or outcome.

This field is a relationship field.

EnblProgramTaskProgress (the master object)
- **Relationship name:** EnblProgramTaskProgress
- **Relationship type:** masterdetail
- **Refers to:** [EnblProgramTaskProgress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enblprogramtaskprogress.html)

### MeasureComputationResult

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** The calculated progress through the measure’s requirements for a milestone or outcome. For example, if the measure is the dollar amount of all closed opportunities, then the field value is measured in dollars.

For a composite milestone or a composite outcome, this value represents the progress through only one measure associated with the milestone or outcome.

