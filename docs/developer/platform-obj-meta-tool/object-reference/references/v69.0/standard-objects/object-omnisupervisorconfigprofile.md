---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3604671109053191388c020ddb8c85ea1e64bec804c04c822f1366ee3851957c
title: OmniSupervisorConfigProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-omnisupervisorconfigprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfigprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbc37afab9b2cc8eab59cd707330ea2c06323f922c964cc06741bae586579ede
products:
  - Salesforce Platform
---
# OmniSupervisorConfigProfile

Represents the supervisor profiles to which a Command Center for Service configuration applies. User-level configurations override profile-level configurations.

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

### ProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** A unique identifier for the profile that’s associated with this Command Center for Service configuration. A profile can be associated with only one Command Center for Service configuration. This field is unique within your org.

This is a relationship field.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

