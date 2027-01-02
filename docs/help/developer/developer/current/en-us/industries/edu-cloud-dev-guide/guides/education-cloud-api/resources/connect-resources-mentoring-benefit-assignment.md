---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d539e1f91f767938dddaf11b49d8ab7a86c4c70fc4c661c55d58f8f7f70e02b3
title: Benefit Assignment (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-mentoring-benefit-assignment.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-mentoring-benefit-assignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84596d5636334a341489c8794e270949ac0db528841b564ef2fed315bca521b1
products:
  - Education
---

# Benefit Assignment (POST)

Add the provider’s contact ID to the benefit assignment record. Create Party-Role Relationship (PRR) and Contact Contact Relationship (CCR) records if the records aren’t already present.

A PRR refers to a matching record between a mentor and a mentee depending on the benefit provided and sought after. A CCR is a record that represents contact relationships between corresponding mentors and mentees, indicating the connection between a mentor contact and a mentee contact.

## Resource


```nolang
/connect/education/mentoring/benefit-assignment/BENEFIT_ASSIGNMENT_ID/provider
```

The _benefitAssignmentId_ parameter is the ID of the benefit assignment record. In a mentorship benefit scenario, a benefit assignment record represents the connection between a mentor, a mentee, and the benefit that’s provided.

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/education/mentoring/benefit-assignment/0N_DSG0000000_RXT2_AE/provider
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "providerId": "0WqSG0000000Frt0AE"
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`providerId`|String|ID of the provider offering record associated with the benefit assignment.|Required|60.0|

## Response Body for POST

[Mentoring Benefit Assignment](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-mentoring-benefit-assignment-output.md)

