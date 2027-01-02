---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c5e9b6b18b2c1bf3307c9f86929c39008c36cbe3bb1fbdff740611ae6de1ba9
title: WorkSkillRouting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-workskillrouting.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-workskillrouting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 739f346a864b63eebca10bba492273a6c978092f8c1575ac6e6696cab0d05758
products:
  - Salesforce Platform
---
# WorkSkillRouting

Represents a setup object that stores a set of WorkSkillRoutingAttribute objects. These objects are used to route a work item to an agent who has the skills necessary to take the work.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

WorkSkillRouting components have the suffix `workSkillRouting` and are stored in the `workSkillRoutings` folder.

## Version

Introduced in API version 46.0.

## Fields

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether assignment rules are active and can be evaluated.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for this object. This display value is the internal label that is not translated.

### relatedEntity

- **Type:** string
- **Required:** Yes
- **Description:** Required. Type of Salesforce object that the attributes are associated with.

### workSkillRoutingAttributes

- **Type:** [WorkSkillRoutingAttribute[]](#workskillroutingattribute-type)
- **Required:** No
- **Description:** A set of mappings between work-item field values and skills. Create one attribute mapping set for each object.

## WorkSkillRoutingAttribute Type

Represents the routing assignments between object attributes and skills. Attributes are used to route a work item to an agent who has the skills necessary to take the work.

### Fields

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. Field that this attribute applies to.

#### isAdditionalSkill

- **Type:** boolean
- **Required:** No
- **Description:** After a designated timeout period, additional skills are dropped from Omni-Channel routing. The case is then routed to the best-matched agent even if they don’t have all the skills.

#### skill

- **Type:** string
- **Required:** Yes
- **Description:** Required. Skill used to route the work item when the attribute maps to the value selected.

#### skillLevel

- **Type:** int
- **Required:** No
- **Description:** Level of the skill required. This value can range from 0 to 10.

#### skillPriority

- **Type:** int
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** For additional skills, specify the order in which a skill is dropped if after the Drop Additional Skills Timeout on the routing configuration, no agent with that skill is available. Skills with a lower priority rank (9 or 10) are dropped first. Skills with a higher priority rank (0 or 1) are dropped last. Skills with the same priority value are dropped as a group. You can set skill priority using attribute setup for skills-based routing or Apex code.

#### value

- **Type:** string
- **Required:** No
- **Description:** Attribute value that is assigned to the selected skill.

## Declarative Metadata Sample Definition

The following is an example of a WorkSkillRouting component.

```
<?xml version="1.0" encoding="UTF-8"?>
<WorkSkillRouting xmlns="http://soap.sforce.com/2006/04/metadata">
  <isActive>true</isActive>
  <masterLabel>Attribute setup for skills-based routing for Case object</masterLabel>
  <relatedEntity>Case</relatedEntity>
  <workSkillRoutingAttributes>
    <field>Case.Origin</field>
    <isAdditionalSkill>false</isAdditionalSkill>
    <skill>Technical_Skill</skill>
    <skillLevel>3</skillLevel>
    <skillPriority>2</skillPriority>
    <value>Web</value>
  </workSkillRoutingAttributes>
</WorkSkillRouting>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

