---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25b4b0249aab51b91bb334b4575a5e744c17fad4bcc93c399fdc8992fc47e3fd
title: Configuration Get Instance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-get-configuration-instance-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-get-configuration-instance-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60b32344e860371be3719493d247baea4a33c8528895550f292521da76c14284
products:
  - Revenue Cloud
---

# Configuration Get Instance

Output representation of the request to retrieve the configuration instance.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors, which contains an error code and a message.|Small, 60.0|60.0|
|`success`|Boolean|Indicates whether the call was successful (`true`) not (`false`).|Small, 60.0|60.0|
|`transaction`|Map\<String, Object>|Transaction JSON payload representing an object in an external system that’s used to create a session.|Small, 60.0|60.0|

