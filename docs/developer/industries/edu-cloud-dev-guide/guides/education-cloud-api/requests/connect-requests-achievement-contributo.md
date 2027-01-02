---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41337ae93eddc2c9fcbf83d893d5a65b88f2c4986be972cbc38eb9a40ff888a6
title: Achievement Contributor Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-achievement-contributo.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-achievement-contributo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6aef63f37b045392a8737af8ce61c3ba4748b93e1395c7477d63f48d2c9001ef
products:
  - Education
---

# Achievement Contributor Input

Input representation of contributor for a group achievement mapping.

## JSON Example


```nolang
{
  "achievementContributors": [
    {
      "id": "String",
      "minimumGrade": "Double",
      "type": "AchievementContributorTypeEnum",
      "courseExternalId": {
        "fieldName": "external_course_id",
        "fieldValue": "12345"
      },
      "programExternalId": {
        "fieldName": "program_course_id",
        "fieldValue": "12345"
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`courseExternalId`|[Edu External ID Details Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-edu-external-id-detail.md)|External ID of the course.|Optional|62.0|
|`id`|String|ID that contributes to this group achievement.|Optional|62.0|
|`minimumGrade`|Double|Minimum grade required for given achievement.|Optional|62.0|
|`programExternalId`|[Edu External ID Details Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-edu-external-id-detail.md)|External ID of the program.|Optional|62.0|
|`type`|String|Type of contributor for given group achievement.|Optional|62.0|

