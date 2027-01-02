---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1afbb864711d1f5e809c500a9cd258eb16621711ad45167d67ffa75689d0a5f9
title: LiveChatButtonSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-livechatbuttonskill.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatbuttonskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0be49379e36464a3fa18b00f5d41c9ab31eceb6520917833aabe50212103e76
products:
  - Salesforce Platform
---
# LiveChatButtonSkill

Represents all the skills available to a LiveChatButton except the one currently assigned. To retrieve the skill currently assigned, query LiveChatButton.

## Version

Introduced in API version 25.0.

## Supported Calls

`create()`, `delete()`, `update()`, `query()`

## Fields

### ButtonId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The record ID of the button.
- **Relationship name:** Button
- **Relationship type:** masterdetail
- **Refers to:** [LiveChatButton](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatbutton.html)

### SkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The record ID of the skill.
- **Relationship name:** Skill
- **Relationship type:** relationship
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

## Usage

Use this object to assign a specific skill to a specific button for multi-skill routing. For example:

```
String myButtonId = "button_Id";
String myButtonDevName = "button_DeveloperName";
List<String> skillIds = new List<String>();

//Get one skill ID from button
for(LiveChatButton lcb : [SELECT SkillId FROM LiveChatButton WHERE DeveloperName =:
myButtonDevName]) {
    skillIds.add(lcb.SkillId); 
}
//Get remaining skills from LiveChatButtonSkill join object
for(LiveChatButtonSkill lcbs : [SELECT SkillID FROM LiveChatButtonSkill WHERE ButtonId =:
myButtonId]) {
    skillIds.add(lcbs.SkillId); 
}
//Retrieve all skills into a single list
List<Skill> skills = [SELECT Id, DeveloperName FROM Skill WHERE Id IN :SkillIds];
```

