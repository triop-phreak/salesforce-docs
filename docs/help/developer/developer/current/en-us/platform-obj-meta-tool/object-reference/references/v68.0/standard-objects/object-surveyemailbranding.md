---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1138cb95c23d7cd1c998bb39891eb92642cb03d8e95743b303ed3533d29ba7f
title: SurveyEmailBranding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-surveyemailbranding.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyemailbranding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf29c8425e9b9ed7e30c6db82ea17d65d42cc9ac69fb0785d3f4f0f7bc66f7ee
products:
  - Salesforce Platform
---
# SurveyEmailBranding

Represents the configuration settings for invitation emails sent to survey participants for a particular survey.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only users with the View Setup and Configuration permission can access this object.

  **note:** You can’t define custom fields for the SurveyEmailBranding object using the Object Manager.

## Fields

### Body

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The body text of the invitation email.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique API name of the email branding configuration.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### FooterImageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the content asset that appears in the footer of the invitation email.
- **Relationship name:** FooterImage
- **Relationship type:** relationship
- **Refers to:** [ContentAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentasset.html)

### FromEmailAddress

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The email address that appears in the “From” field when the invitation is sent to participants.

### HeaderImageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the content asset that appears in the header of the invitation email.
- **Relationship name:** HeaderImage
- **Relationship type:** relationship
- **Refers to:** [ContentAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentasset.html)

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the emails. Available languages include:

- Chinese (Simplified)
- Chinese (Traditional)
- Danish
- Dutch
- English
- Finnish
- French
- German
- Italian
- Japanese
- Korean
- Norwegian
- Portuguese (Brazilian)
- Russian
- Spanish
- Spanish (Mexican)
- Swedish
- Thai

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for these email configuration settings.

### Subject

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The subject of the invitation email.

