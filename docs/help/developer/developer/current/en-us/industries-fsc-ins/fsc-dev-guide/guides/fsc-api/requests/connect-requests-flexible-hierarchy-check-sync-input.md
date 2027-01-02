---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc79b6e1826ff0e443c5ff51960bcce0bbf91d263ef7c32bd0e86c178ef69a27
title: Flexible Hierarchy Check Sync Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-check-sync-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-check-sync-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e34627f3234d3df89e6f65869c9a29fb7e5d6996255933c813bf924a6a1bdbe5
products:
  - Financial Services
---

# Flexible Hierarchy Check Sync Input

Input representation to check whether rule-based flexible hierarchies are out of sync in bulk asynchronously.

## JSON Example


```nolang
{
  "hierarchyIds": [
    "1aWfiP0000006DVEBY",
    "1aWfiP0000006DVFBY"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`hierarchyIds`|String[]|IDs of the rule-based flexible hierarchies to evaluate for synchronization with their source data. Each hierarchy is evaluated independently.|Required|68.0|

