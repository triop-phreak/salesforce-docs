---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8238a786aa5cb0d5829f34dccb6501dde70b407d967a99083c028b9d6b534f51
title: GiftEntryGridTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-giftentrygridtemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftentrygridtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: babb4d0f4b38bd2dccf16f4235547faa45d0211ab08c4e8463c9837591a1d4fb
products:
  - Nonprofit
---

# GiftEntryGridTemplate

Represents templates that customize the gift entry grid in Fundraising. Available in API version 66.0 and later.


## Special Access Rules

This object is available only if the Fundraising Access license is enabled, the Fundraising User system permission is assigned to users, and the Gift Entry Grid is enabled.

## Fields

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the gift entry grid template.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether this template is active and available for use in the Gift Entry Grid. Active templates appear as values in the Screen Template Name picklist on the gift batch object.

### IsSingleGiftDefault

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the template is the default template for single gift entry (true) or not (false, the default).

### TemplateConfiguration

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The template configuration file that includes the data for fields, columns, and components.
