---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1102d071c79cd6e3e746398c95ea8cec72dcfa50124d12891519557acc11fbeb
title: Tax Activity View Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-tax-activity-view-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-tax-activity-view-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f0be6e1f7ededdc48678a743a51e413d397e0eeb11297aedb7f2988bc8d2eb9
products:
  - Public Sector
---

# Tax Activity View Input

Per-view selection of sub-views to expand. A sub-view is returned when includeAllSubViews is true or the sub-view is listed.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`includeAllSubViews`|Boolean|When true, every sub-view of this view is expanded. Default is false.|Optional|68.0|
|`subViews`|String[]|Sub-views to expand. Sub-views are off by default. A sub-view is expanded when includeAllSubViews is true or the sub-view is listed here. Unknown sub-view names are rejected.| |68.0|

