---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3657ffc2ecb21322f2b6a94d7e7c9fd182a231312017536cb26eb571198ac521
title: OmniSupervisorConfigUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-omnisupervisorconfiguser.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfiguser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 640ca4f4e76d1b60e2de28c1e1eb38f68729ab08b4a336fbed3e9833850ea2fe
products:
  - Salesforce Platform
---
# OmniSupervisorConfigUser

Represents the users to whom a Command Center for Service configuration applies. User-level configurations override profile-level configurations.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `query()`, `update()`, `retrieve()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### OmniSupervisorConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A unique identifier for the Command Center for Service configuration.

This is a relationship field.
- **Relationship name:** OmniSupervisorConfig
- **Relationship type:** masterdetail
- **Refers to:** [OmniSupervisorConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfig.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** A unique identifier for the user associated with this Command Center for Service configuration. A user can be associated with only one Command Center for Service configuration. This field is unique within your org.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

