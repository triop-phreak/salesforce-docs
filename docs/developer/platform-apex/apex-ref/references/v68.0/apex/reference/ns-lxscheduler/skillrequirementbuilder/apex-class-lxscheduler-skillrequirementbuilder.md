---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0851ddab9f8fb53f8ee805cb60539e4a444457eba5438bf01ae0aa211452e7aa
title: SkillRequirementBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-lxscheduler/skillrequirementbuilder/apex-class-lxscheduler-skillrequirementbuilder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-lxscheduler-skillrequirementbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ac1f043fc4be335a0e2349e7611f3779cee2345178ca975f24e2817f56e1c34
products:
  - Salesforce Platform
---

# SkillRequirementBuilder Class

Contains methods to build an instance of the `lxscheduler.SkillRequirement` class.

A Builder object is obtained by invoking one of the `SkillRequirementBuilder` methods defined by the `SkillRequirement` class.

## Namespace

[LxScheduler](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-lxscheduler.md)

-   **[SkillRequirementBuilder Methods](#skillrequirementbuilder-methods)**  


## SkillRequirementBuilder Methods

The following are methods for `SkillRequirementBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `lxscheduler.SkillRequirement` object.

-   **[setSkillId(skillId)](#setskillidskillid)**  


    Sets the skill that is required to complete a particular task for a work type. This is a required field.

-   **[setSkillLevel(skillLevel)](#setskilllevelskilllevel)**  


    Sets the level of the skill that is required to complete a particular task for a work type


### `build()`

Returns an instance of the `lxscheduler.SkillRequirement` object.

#### Signature

`public lxscheduler.SkillRequirement build()`



#### Return Value

Type: [lxscheduler.SkillRequirement](https://developer.salesforce.com/docs/platform/apex-ref/references/skillrequirement/apex-class-lxscheduler-skillrequirement.md#skillrequirement-class)

### `setSkillId(skillId)`

Sets the skill that is required to complete a particular task for a work type. This is a required field.

#### Signature

`public lxscheduler.SkillRequirementBuilder setSkillId(String skillId)`



#### Parameters

-   **_skillId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    This is a required field.


#### Return Value

Type: [lxscheduler.SkillRequirementBuilder](#skillrequirementbuilder-class)

### `setSkillLevel(skillLevel)`

Sets the level of the skill that is required to complete a particular task for a work type

#### Signature

`public lxscheduler.SkillRequirementBuilder setSkillLevel(Double skillLevel)`



#### Parameters

-   **_skillLevel_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The skill levels can range from zero to 99.99. Depending on your business needs, you might want the skill level to reflect years of experience, certification levels, or license classes.


#### Return Value

Type: [lxscheduler.SkillRequirementBuilder](#skillrequirementbuilder-class)

