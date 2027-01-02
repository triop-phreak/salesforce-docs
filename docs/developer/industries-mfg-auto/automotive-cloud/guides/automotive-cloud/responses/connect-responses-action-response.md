---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f74057155748b4db112ef292fd8d697c5b5bad3bbfac115b49dfae22be9da323
title: Action Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/responses/connect-responses-action-response.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-responses-action-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a76d6533dc61f7f53443d656740a3002aa8f0f7dffa78b7905a3f902335ccfb6
products:
  - Automotive
---

# Action Response

Output representation of the action response of an inbound event.

## Sample Response


```nolang
{
  "actionResponse": [
    {
      "actionName": "CreateUpdateAction",
      "actionOutput": {
        "objectName": "Account",
        "operationType": "Create",
        "recordId": "001xx000003gb9Naac"
      }
    },
    {
      "actionName": "CreateUpdateAction",
      "actionOutput": {
        "objectName": "Account",
        "operationType": "Update",
        "recordId": "001xx000003gb9Naac"
      }
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`action​Name`|String|Action name of the inbound event.|Small, 60.0|60.0|
|`action​Output`|Map\<String, Object>|Action output of the inbound event.|Small, 60.0|60.0|

