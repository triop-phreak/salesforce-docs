---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1274968057973cd88a5299a1ec8b0f156dcefa0da29da20a02b7e6fc83716b8b
title: LightningOnboardingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-lightningonboardingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lightningonboardingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 572e9deb687cb3e2c9f59c7bcd42051a971fdf83392e1ff00c4a1adbc8f756ed
products:
  - Salesforce Platform
---
# LightningOnboardingConfig

Represents the feedback provided when users switch from Lightning Experience to Salesforce Classic. Admins can customize the question, how frequently the form appears, and where the feedback is stored in Chatter from the Adoption Assistance page in Lightning Experience Setup.

See [Switch to Salesforce Classic Feedback Form](https://help.salesforce.com/articleView?id=lex_encourage_work_feedback.htm) in Salesforce Help for more details.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object’s name.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CollaborationGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the Chatter Group where the user feedback is posted.

This is a relationship field.
- **Relationship name:** CollaborationGroup
- **Relationship type:** relationship
- **Refers to:** [CollaborationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgroup.html)

### CustomQuestion

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Text of the custom question added by the admin. Maximum of 1,000 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### FeedbackFormDaysFrequency

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of days between showing the feedback form when a user switches. A value of `0` indicates that the form is shown for every switch. Maximum of 30.

### IsCustom

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if a feedback form includes a custom question `yes` or not `no`.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates the language used in the org where the feedback form was created.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for the prompt. Maximum of 80 characters.

### PromptDelayTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 48.0
- **Description:** Indicates the amount of time in seconds to delay between instances of all prompts, both org- and Salesforce-created. Minimum of 0 hours and 0 minutes. Maximum of 99 hours and 59 minutes.

### SendFeedbackToSalesforce

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if the user feedback can be shared with Salesforce. If `yes`, share the feedback with Salesforce. If `no`, the feedback is only shared in the Chatter Group chosen when customizing the form. The default value is `false`.

