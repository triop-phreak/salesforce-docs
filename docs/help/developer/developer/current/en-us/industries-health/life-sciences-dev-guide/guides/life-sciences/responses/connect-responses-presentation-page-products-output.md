---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7d4ef20a90e7a86ba38bd455fc0f09e9c3ab7ace82cdcc123a294be3e4875d2
title: Presentation Page Product Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-presentation-page-products-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-presentation-page-products-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dadce65be8268e3de7faf792358501d64eff215487adbac95c363a3dbd17e6a1
products:
  - Life Sciences
---

# Presentation Page Product Output

Represents the output for Presentation Page Products API.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the request was successfully accepted or processed.|Small, 65.0|65.0|
|`message`|String|Message that provides details about the request outcome.|Small, 65.0|65.0|
|`errors`|List\<String>|List of errors that occurred during the request validation.|Small, 65.0|65.0|

## Example


```nolang
{
                            "isSuccess": true,
                            "message": "Presentation page products created successfully",
                            "errors": []                   
                            }
```

