---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bd7ed3ecda284a07ecebde7ffd17768250ff02a02e1f86e8a2145aadcf82a9b
title: Premium Preview Reference Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-premium-preview-reference.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-premium-preview-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4a6936f8fd88d00afec2102cae3e18c38314dc7b214c10b640ccabf0760772b
products:
  - Insurance
---

# Premium Preview Reference Input

Input representation of a node within the insurance policy hierarchy whose rolled-up premium amounts you want to compute.

## JSON Example


```nolang
{
  "recordId": "0YWxx00000000CvGAI"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`recordId`|String|ID of the policy-hierarchy node to compute. Valid node types include the insurance policy, Insurance Policy Asset (IPA), Insurance Policy Participant (IPP), Insurance Policy Coverage (IPC), or surcharge.|Optional|68.0|

