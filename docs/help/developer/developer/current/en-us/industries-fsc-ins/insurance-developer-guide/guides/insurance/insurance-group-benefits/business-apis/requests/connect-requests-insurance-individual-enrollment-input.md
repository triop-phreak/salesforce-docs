---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d77563ef0426b59824632af14afff81cd70155e47a845955450f8b4504df68d1
title: Individual Enrollment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-individual-enrollment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-individual-enrollment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cde405e97011fbc2af0ddd11ff44a2afd55e739e6d2995ff23bd8dc956959a98
products:
  - Insurance
---

# Individual Enrollment Input

Input representation for individual enrollment.

## JSON Example


```nolang
{
  "flowName": "MyEnrollmentFlow",
  "plan": "0gpp00000004C9wAAE",
  "shouldReprice": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowName`|String|API name of an optional flow to run as part of the enrollment process.<br/>The default value is Process Group Census Member Data.|Optional|65.0|
|`plan`|String|ID of the root contract group plan.|Required|65.0|
|`shouldReprice`|Boolean|Indicates whether to recalculate the premiums (`true`) or not (`false`). If set to `false`, the API uses the premiums from the existing Group Census Member Plan records instead of recalculating them. The default value is `true`.|Optional|68.0|

