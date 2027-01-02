---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e441bbb3ef196761bbb0421629634dbcda6767f0ae8a409cdeba2fa82fff9936
title: Content Management Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-content-management-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-content-management-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d133a747cef71961ee0866a3c3f4fd4b1b7574301063383fa3b4d4b6b222cb6
products:
  - Life Sciences
---

# Content Management Output

Represents the information about the job status and any associated messages returned for Content Management APIs.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the request was successfully accepted or processed.|Small, 65.0|65.0|
|`message`|String|Message that provides details about the request outcome.|Small, 65.0|65.0|
|`errors`|List\<String>|List of errors that occurred during the request validation.|Small, 65.0|65.0|
|`jobId`|String|Job ID of the asynchronous processing of the request.|Small, 65.0|65.0|

## Example


```nolang
{
                            "isSuccess": true,
                            "message": "Create Presentation Request Accepted for processing",
                            "errors": [],
                            "jobId": "20V**********"
                            }
```

