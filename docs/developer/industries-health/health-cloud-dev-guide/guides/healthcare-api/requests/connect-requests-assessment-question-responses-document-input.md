---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1a3b20eba096ce770e1c185ef0df997887dcca40ec75eec50dc8bca436cbf88
title: Assessment Question Responses Document Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-assessment-question-responses-document-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-assessment-question-responses-document-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f20a26ca07b6ee5eab46447a0b6b58b897d754b730abdff0b68b3c9894685e5f
products:
  - Health
---

# Assessment Question Responses Document Input

The request payload containing assessment IDs and an optional flag to include previous responses.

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

