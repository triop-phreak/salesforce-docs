---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12b88c9008a6a9ab2a92714d5e5a73463baae3e4197fd9b556b0da0a40d474fa
title: Process Definition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-process-definition-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-process-definition-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d9883853b8e15e942cb16236cbe30e853e070a1dc95589221f522ddefc3029b
products:
  - Health
---

# Process Definition Input

Input representation of the verification process definition.

## Root XML tag

`<processDefinition>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`layoutType`|String|Indicate whether the display layout of the search component is tab or stacked.|Optional|54.0|
|`processDetail`|[Process Detail Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-process-detail-input.md)[]|Represents the verification-related details.|Required|54.0|

