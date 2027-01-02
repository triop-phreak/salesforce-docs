---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dba6af6546768c86652d207cdc40e83973a0e67129445996e952ef3cd3548d87
title: Page Specification Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/industries/requests/connect-requests-page-specificatio.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-page-specificatio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3dbdcde76217e94d1d3ad0b6602c53888be3e75bd71d99bb2f819da97588b7b
products:
  - Life Sciences
---

# Page Specification Input

Input representation of the page specification details.

## Root XML tag

`<PageSpecification>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addToTargetFile`|Boolean|Indicates whether the page must to be added to the target file (`true`) or not (`false`).|Required|55.0|
|`page`|Integer|The page number of the document to be split.|Required|55.0|
|`rotation`|Integer|The angle at which the page needs to be rotated.<br/>Valid values are: 0, 90, 180, 270, or 360.|Required|55.0|

