---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2b4fe37d9a3ba0b45c9d6bd118d8c3a44e70b17842017acce46623519217ae8
title: Assessment Question Responses Document (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-assessment-question-responses-document.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-assessment-question-responses-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 066ea86e5bb081a3fa22b430e2b6258ecb1c9c0280979f5867b75fae311105b3
products:
  - Health
---

# Assessment Question Responses Document (POST)

Creates a PDF document containing assessment question responses and stores it as a ContentDocument.

## Resource


```nolang
/connect/health/assessments/assessment-question-responses-document
```

## Available Version

68.0

## HTTP Methods

POST

## JSON example


```nolang
{
  "assessmentIds": ["0Ad9E000000abc1AAA", "0Ad9E000000abc2AAA"],
  "includePreviousResponses": true
}

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`assessmentIds`|String[]|The list of Assessment record IDs to include in the document. Supports internal Discovery Framework assessments and external assessments.|Required|
|`includePreviousResponses`|Boolean|When `true`, includes previous assessment responses for the same assessment definition in the generated document. Defaults to `false`.|Optional|

## Response Body for POST

[Assessment Question Responses Document](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-assessment-question-responses-document-output.md)

