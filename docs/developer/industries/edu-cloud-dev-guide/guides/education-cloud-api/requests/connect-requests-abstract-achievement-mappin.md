---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73231773d2677524c2456e44b9dd44eb962bfa8eb99ab3f91ce2f7b1f4584dbc
title: Group Achievement Mapping Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-abstract-achievement-mappin.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-abstract-achievement-mappin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97e13204aba74fdfa5e779ecd19f3d5830944182d702038eed076f4a0a6ed55e
products:
  - Education
---

# Group Achievement Mapping Input

Input representation of a mapping to a given achievement that contains the shared attributes across the mapping types.

## JSON Example


```nolang
{
  "createRecords": [
    {
      "type": "Single Achievement",
      "minimumGrade": 2.5,
      "duration": 4,
      "durationUnit": "Credit Hours",
      "learningId": "0tyxx00000003xyAAA"
    },
    {
      "type": "Single Achievement",
      "minimumGrade": 3,
      "duration": 5,
      "durationUnit": "Credit Hours",
      "learningId": "0tyxx00000003mqCAB"
    },
    {
      "type": "Group Achievement",
      "achievementContributors": [
        {
          "id": "0tyxx00000002mbAAA",
          "minimumGrade": 6,
          "type": "Learning"
        },
        {
          "id": "0tyxx00000002ppAAA",
          "minimumGrade": 5,
          "type": "Learning"
        }
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`type`|String|The type of achievement mapping. <br/>Valid values are:<br/><ul><li>`Single Achievement`</li><li>`Group Achievement`</li><li>`Skill Achievement`</li></ul>|Required|62.0|
|`achievementContributors`|[Achievement Contributor Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-achievement-contributo.md)|Contributor to an achievement within a learning object.|Optional|62.0|

