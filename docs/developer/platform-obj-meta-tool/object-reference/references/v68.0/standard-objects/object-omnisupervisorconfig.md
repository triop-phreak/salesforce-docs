---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e15680de49e78194eb46d82a958f9447e76173da06b431bdb10ef541f4634d6b
title: OmniSupervisorConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-omnisupervisorconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c08f524a056a608eeaff52671735bcb7868adece1c7b4d0be1dc8e0b206b9fbc
products:
  - Salesforce Platform
---
# OmniSupervisorConfig

Represents the Command Center for Service configuration for an assigned group of supervisors.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object’s name.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### IsTimelineHidden

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Description:** If set to `true`, hides the agent timeline from the supervisors assigned to this Command Center for Service configuration. The default value is `false`.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of this Command Center for Service configuration.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A unique label name for this Command Center for Service configuration. The name must begin with a letter. The name can contain alphanumeric characters and underscores. The name can’t contain spaces, two consecutive underscores, or end with an underscore. The name appears as Command Center for Service Configuration Name in the UI.

### SkillVisibility

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Determines which work items based on skills are visible to the supervisors assigned to this Command Center for Service configuration. Possible values are:

This field is available in API version 53.0 and later.
- **Possible values:**
  - **AllSkills** — AllSkills — Show work items with all skill requirements selected in this Command Center for Service configuration.
  - **AnySkill** — AnySkill — Show work items with at least one skill requirement selected in this Command Center for Service configuration.

