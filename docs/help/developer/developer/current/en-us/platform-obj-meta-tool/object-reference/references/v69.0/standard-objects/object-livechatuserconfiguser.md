---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 650b0ff83f32b4ca52c024e720e041e53a895076218ba339909efe77816ebf9e
title: LiveChatUserConfigUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-livechatuserconfiguser.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatuserconfiguser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e31fb123eb1cccebee8205dd6435d3a8a29f75b12dd2ef4c63315a9e7a19b09
products:
  - Salesforce Platform
---
# LiveChatUserConfigUser

Represents a join between Live Chat User Config and User.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `delete()`, `query()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only authenticated internal and external users can access this object.

## Fields

### LiveChatUserConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The record ID of the agent configuration
- **Relationship name:** LiveChatUserConfig
- **Relationship type:** masterdetail
- **Refers to:** [LiveChatUserConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatuserconfig.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The record ID of the user
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use this object to assign specific agent configurations to specific users.

