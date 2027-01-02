---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: baad58c6745637c4a65d0baef74cf35fe165025aaf6e3d1c5703742719cdc25e
title: DescribeAvailableQuickActionResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describeavailablequickactionresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeavailablequickactionresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7b4d4eb7db48f3ffb6a93493cbdd0a503d97a250f115137a2d2f265e534a21d
products:
  - Salesforce Platform
---

# DescribeAvailableQuickActionResult

Returns an array of DescribeAvailableQuickActionResult objects.

The [`describeAvailableQuickActions()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeavailablequickactions.md) call returns an array of DescribeAvailableQuickActionResult objects. In API version 28.0, each DescribeAvailableQuickActionResult object represents details about actions available for a specified parent. In API version 29.0 and greater, each DescribeAvailableQuickActionResult object represents details about actions available for a specified context.

| Name             | Type   | Description                                                                                                                                  |
| ---------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `actionEnumOrId` | string | The unique ID for the action. If the action doesn’t have an ID, its API name is used. This field is available in API version 35.0 and later. |
| `label`          | string | The action label.                                                                                                                            |
| `name`           | string | The action name.                                                                                                                             |
| `type`           | string | <ul><li>`LogACall`</li><li>`SocialPost`</li><li>`Canvas`</li><li>`Create`</li><li>`VisualforcePage`</li><li>`Update`</li></ul>               |
