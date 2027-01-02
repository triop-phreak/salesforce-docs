---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 837bd39ac321cc3d4f0aaba5ae47329f5306725b90dd1bb08685ac6983a7b3a8
title: Reopened By Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-reopened-by-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-reopened-by-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c765fd9248f6200490132f3436285529a0b50a067ed2121ee76dc2849f24b6a3
products:
  - Life Sciences
---

# Reopened By Input

The name of the person who reopened the care request.

## Root XML tag

`<reopenedBy>`

## JSON example


```nolang

"reopenedBy": {
   "username": "admin@um.org"
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`username`|String|The user who reopened the care request.|No<br/>Note: This field is required if `reopenedBy` is passed in the request.|52.0|

