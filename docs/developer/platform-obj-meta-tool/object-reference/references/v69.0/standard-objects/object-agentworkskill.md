---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 870e0157aa4af05c641f4a97bc2e2613a93d4f2f115ff1ecc12af025d25c4a98
title: AgentWorkSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-agentworkskill.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agentworkskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 545b87b1dec1a571c19e775ffad430fa767bc42f180c2b67e63594ed89c52077
products:
  - Salesforce Platform
---

# AgentWorkSkill

Represents a skill used to route a work assignment to an agent. AgentWorkSkill is used for reporting and represents the result of a routing decision.

## Version

Introduced in API version 42.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.

## Fields

### AgentWorkId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The AgentWork object associated with this skill.
- **Relationship name:** AgentWork
- **Relationship type:** masterdetail
- **Refers to:** [AgentWork](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agentwork.html)

### IsAdditionalSkill

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 48.0
- **Description:** After a designated timeout period, a skill marked as additional is dropped from Omni-Channel routing. The case is then routed to the best-matched agent, even if the agent doesn’t have all the skills. The default value is false.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An automatically generated ID number that identifies the record.

### SkillId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The skill that is required or additional.
- **Relationship name:** Skill
- **Relationship type:** relationship
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

### SkillLevel

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The level of the required or additional skill. Skill levels can range from 1 to 10. Depending on your business needs, you might want the skill level to reflect years of experience, certification levels, or license classes.

### SkillPriority

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** For additional skills, specifies the order in which skills are dropped if after the specified timeout no agent with that skill is available. Higher priority-value skills are dropped first. Lower priority-value skills, for example 0, are dropped last. Skills with the same priority value are dropped as a group. You can set skill priority using attribute setup for skills-based routing or Apex code.

### WasDropped

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 48.0
- **Description:** For skills marked as additional, indicates if the skill was dropped from Omni-Channel routing because an agent with this skill was not available. The default value is false.
- **Default value:** false

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AgentWorkSkillChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

