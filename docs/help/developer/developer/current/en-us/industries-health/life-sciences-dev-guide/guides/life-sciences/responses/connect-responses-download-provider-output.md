---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d055bdfd5a64486927a59eada1a2fb3d1d888ae3efbcd2c34fa6d9a7bcc33c6b
title: Download Provider Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-download-provider-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-download-provider-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c73be031c390daf027e52e3545fcc6d1dfcac957c3d29d7f79db9a9d7a99386
products:
  - Life Sciences
---

# Download Provider Output

The response representation containing the status of the provider download request and the resulting data.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`code`|String|The API response code, such as 200 or 500.|
|`message`|String|In case of a failure, this property provides error details.|
|`response`|Map\<String, Object>|The actual response data, which includes information about the created entities such as accounts and contact point addresses.|
|`success`|Boolean|Indicates whether the API request was successful.|

