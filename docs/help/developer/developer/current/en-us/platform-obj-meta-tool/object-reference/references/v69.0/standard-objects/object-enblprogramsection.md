---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09a0650811123ac69891c0ce70b5e1b7a03ef8b2efd9504e9300ed8110d618c2
title: EnblProgramSection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-enblprogramsection.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enblprogramsection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bd512fdb115691ca4eed2d7d2fb3aa43364dd4526c91253af7018fb9a8f7ce9
products:
  - Salesforce Platform
---
# EnblProgramSection

Represents an optional section in an Enablement program. A section can include other program items, such as milestones and exercises.

## Version

Introduced in API version 60.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- - For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.
- For partner users who take Partner Enablement programs, the Take Partner Enablement Programs permission is required. This permission is enabled by default as part of the Use Partner Enablement Programs permission set, which comes with the Enablement add-on license. Partner Enablement also requires a [supported Partner Relationship Management (PRM) add-on license](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&type=5).

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 61.0
- **Description:** The unique name of the object in the API. The name:

- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can’t include spaces
- can’t end with an underscore
- can’t contain 2 consecutive underscores

In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### EnablementProgramId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The Enablement program that contains the section. This field is a relationship field.
- **Relationship name:** EnablementProgram
- **Relationship type:** relationship
- **Refers to:** [EnablementProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enablementprogram.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The title of the section that’s visible to users when they take the program.

### SequenceNumber

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** A number that specifies the order of the section, relative to other sections, starting at 0.

