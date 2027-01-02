---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8b060c5d61aacc5ff6eaf757f675fadf78113c5a0886547741ef95a54832262
title: PresenceUserConfigUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-presenceuserconfiguser.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presenceuserconfiguser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c00cc84fc8569a30dbcb01215060f3adcc1bc00e3d326ef072eac850ceacafb
products:
  - Salesforce Platform
---
# PresenceUserConfigUser

Represents a configuration that determines the settings that are assigned to a presence user. These user-level configurations override profile-level configurations.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `query()`, `update()`, `retrieve()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### PresenceUserConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the presence configuration.
- **Relationship name:** PresenceUserConfig
- **Relationship type:** masterdetail
- **Refers to:** [PresenceUserConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presenceuserconfig.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the user who’s associated with this presence configuration. A user can be associated with only one presence configuration.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

