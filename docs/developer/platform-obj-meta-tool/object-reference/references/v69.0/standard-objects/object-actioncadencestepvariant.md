---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e84b4e285f06539e5734b6c10e6c8d2ac668c85360287b2dab511d5b3ffe2fd
title: ActionCadenceStepVariant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-actioncadencestepvariant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencestepvariant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52246fe413a46d432c6be2e5563086d56b0ae232fc6b238de3b6c0f82e948a4d
products:
  - Salesforce Platform
---

# ActionCadenceStepVariant

Represents an email template or call script variant associated with an action cadence step. Email and call steps can have up to 3 variants associated so sales teams can compare the engagement results.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Sales Engagement and Allow Email Template and Call Script Variant Testing must be enabled.

## Fields

### ActionCadenceStepId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related action cadence step.

This is a relationship field.
- **Relationship name:** ActionCadenceStep
- **Relationship type:** masterdetail
- **Refers to:** [ActionCadenceStep](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencestep.html)

### SplitPercentage

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage of emails to send or calls to make using this email template or call script variant. The total for all variants must be 100%.

### TemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the associated email template or call script.

This is a polymorphic relationship field.
- **Relationship name:** Template
- **Relationship type:** polymorphic
- **Refers to:** [CallTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calltemplate.html), [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of the associated action cadence step.

Only email and call steps can have an associated action cadence step variant.
- **Possible values:**
  - **AutoSendAnEmail** — AutoSendAnEmail
  - **Branch** — Branch
  - **Copilot** — Copilot
  - **CreateTask** — CreateTask
  - **DaisyChain** — DaisyChain
  - **LinkedInConnection** — LinkedInConnection
  - **LinkedInMail** — LinkedInMail
  - **ListenerBranch** — ListenerBranch
  - **MakeACall** — MakeACall
  - **PlatformScreenFlow** — PlatformScreenFlow — Available in version 55.0 and later.
  - **Root** — Root
  - **SendAMessage** — SendAMessage
  - **SendAnEmail** — SendAnEmail
  - **Terminal** — Terminal
  - **Wait** — Wait

## Usage

Use ActionCadenceStepVariant to retrieve the email template or call script for an action cadence step:

```
SELECT SplitPercentage, TemplateId FROM ActionCadenceStepVariant WHERE ActionCadenceStepId=:[idValue]
```

Use ActionCadenceStepVariant to retrieve the call scripts from all call steps:

```
SELECT SplitPercentage, TemplateId, ActionCadenceStepId FROM ActionCadenceStepVariant WHERE Type='MakeACall'
```

