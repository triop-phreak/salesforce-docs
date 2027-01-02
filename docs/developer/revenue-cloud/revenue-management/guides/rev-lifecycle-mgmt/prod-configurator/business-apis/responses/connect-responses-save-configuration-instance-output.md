---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd77bd946b7da5736d1995ccf33814ac7d604dda300777bc731f5f5ddadf2dd3
title: Configuration Save Instance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-save-configuration-instance-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-save-configuration-instance-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ced97bb4c50c78726b376dd2cbc215331c4b1193f12aedf0b3908547b1c8065e
products:
  - Revenue Cloud
---

# Configuration Save Instance

Output representation of the response that’s returned with a save configuration request.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors, which contains an error code and a message.|Small, 60.0|60.0|
|`success`|Boolean|Indicates whether the call was successful (`true`) not (`false`).|Small, 60.0|60.0|

