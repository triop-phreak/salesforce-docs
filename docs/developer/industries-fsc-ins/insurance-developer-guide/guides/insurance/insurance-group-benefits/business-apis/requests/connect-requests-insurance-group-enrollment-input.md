---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab8a5380f8ae27a42a137cc488e1a9196b16c704b1e092276f646a2803807fcd
title: Group Enrollment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-group-enrollment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-enrollment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2435ff728c90effb4d1bf443c06c9f48c4bf7f6f5c003590a93c7b8b850bec33
products:
  - Insurance
---

# Group Enrollment Input

Input representation for the Group Enrollment API. Use these properties to label the asynchronous bulk enrollment job and, optionally, to specify a custom flow to run for each member of the census.

## JSON Example


```nolang
{
  "batchJobName": "GroupBenefitsEnrollment_Q1",
  "flowName": "MyEnrollmentFlow"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`batchJobName`|String|Name that identifies the asynchronous batch job that enrolls the members of the group census. Use a descriptive value so that you can locate the job later when tracking its status.|Optional|65.0|
|`flowName`|String|API name of an optional custom flow to run for each member as part of the bulk enrollment, endorsement, or renewal process. If you don't specify a value, the default Enroll Member flow is used.|Optional|68.0|

