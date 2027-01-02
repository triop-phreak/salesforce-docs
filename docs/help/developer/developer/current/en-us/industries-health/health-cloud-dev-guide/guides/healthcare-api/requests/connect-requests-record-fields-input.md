---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f1a3ed12cdc6b4a218c3454710d985f827b3db5f5b15066a84ef940ae429e68
title: Record Fields Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-record-fields-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-record-fields-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 421c4a29f13d51796547263c613b35dae092549938bc757035f47d522f3d760f
products:
  - Health
---

# Record Fields Input

Input representation of the request to create a generic object, such as an account, or referral details.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fields`|Map\<String, Object>|Map of API names and values.|Required<br/>This is an optional field for performers and requester.|59.0|
|`id`|String|ID of the object. <br/>If you don’t specify an ID, the API creates an object with the provided fields.|Required<br/>This is an optional field for performers and requester.|59.0|

