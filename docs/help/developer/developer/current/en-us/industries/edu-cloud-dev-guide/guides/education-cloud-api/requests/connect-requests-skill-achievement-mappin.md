---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07b68a0a166b8f64d1e0763d95fb8d5593333ee874328918a5350db453c1bb74
title: Skill Achievement Mapping Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-skill-achievement-mappin.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-skill-achievement-mappin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6062eefe77245f7b65d4f36d2facaaebfa85a2322effd3105fa9dfb627225f1
products:
  - Education
---

# Skill Achievement Mapping Input

Input representation of a mapping that’s associated with an existing skill or must be created as a learning achievement.

## JSON Example


```nolang
{
  "name": "Advanced Java Programming",
  "description": "Technical Skill in Java",
  "learningAchievementId": "0u9SG0000001mCdYAI"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|Description of the skill and the learning achievement.|Optional|62.0|
|`learning​AchievementId`|String|ID of the learning achievement that fulfills this skill achievement.|Optional|62.0|
|`name`|String|Name of the skill and the learning achievement.|Required|62.0|

