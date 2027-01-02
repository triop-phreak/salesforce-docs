---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98810f28d73b43f86585a0692d13a086bfb150282eef2a9f9a029c23f4d2df2f
title: Content Document Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-content-document-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-content-document-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab22764da1bd0854f6f95ceffba3191b0078ba8059f3ecfbcc06b8a87aa29a1b
products:
  - Life Sciences
---

# Content Document Input

Input representation for documents linked to the care request record.

## Root XML tag

`<documents>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`category`|String|The category that the supporting content belongs to. This is unavailable for PATCH requests.|Required|63.0|
|`id`|String|ID of the clinical document present in the ContentDocument object.|Required|55.0|
|`reason`|String|The code representing the reason why the supporting content is required. This is unavailable for PATCH requests.|Optional|63.0|
|`sequence`|String|The sequence number of the content when multiple contents are available. This is unavailable for PATCH requests.|Optional|63.0|

