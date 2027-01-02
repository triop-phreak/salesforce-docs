---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01ecb15964c6164dd2beaff86d33e74008724439e1e6cec5cc278da86fe9e16c
title: PromptAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-promptaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promptaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 511e5f4d43056ec71386396f9b0e69a838c4912616d0cba037c1cc19feb2bb29
products:
  - Salesforce Platform
---
# PromptAction

Represents how the user interacted with the in-app guidance prompt or walkthrough.

Prompts and walkthroughs help users discover your products and services, adopt your processes, or learn how to use a new feature. Add prompts and walkthroughs in Lightning Experience pages or apps or in supported Experience Cloud site pages. Add an optional action button or link that goes to a URL. Track views, action button clicks, and walkthrough completions.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To add, edit, manage, and view prompts and walkthroughs in Lightning Experience or in Experience Cloud sites, multiple permissions are required. See [Permissions for Creating and Accessing In-App Guidance](https://help.salesforce.com/s/articleView?id=sales.customhelp_lex_wt_license.htm&type=5) in Salesforce Help.

## Fields

### LastDisplayDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Indicates the date the in-app guidance was last displayed to the user.

### LastResult

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates the last user interaction.
- **Possible values:**
  - **CustomAction** — CustomAction
  - **Dismiss** — Dismiss
  - **Error** — Error
  - **Finish** — Finish — (walkthroughs only)
  - **NoAction** — NoAction
  - **NotSeen** — NotSeen
  - **Snooze** — Snooze

### LastResultDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Indicates the date the in-app guidance was last interacted with.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the in-app guidance.

### PromptVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the PromptVersion object.

This is a relationship field.
- **Relationship name:** PromptVersion
- **Relationship type:** relationship
- **Refers to:** [PromptVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promptversion.html)

### SnoozeUntil

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The timestamp for when the user’s snooze request expires. The user won’t see the prompt again until they navigate to the page after the snooze time expires.

### StepCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Indicates the total number of steps in the walkthrough.

### StepNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Indicates the number of the last step the user viewed or interacted with in a walkthrough. Maximum value is 10.

### TimesActionTaken

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Number of times that the user took action on the in-app guidance.

### TimesDismissed

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Number of times that the user dismissed the in-app guidance.

### TimesDisplayed

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Number of times that the in-app guidance was displayed to the user.

### TimesSnoozed

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The total number of times the user snoozes the prompt.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the user.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PromptActionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promptactionownersharingrule.md)

- [PromptActionShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promptactionshare.md)

