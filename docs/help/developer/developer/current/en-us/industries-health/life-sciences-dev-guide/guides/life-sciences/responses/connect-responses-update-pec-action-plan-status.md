---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbeeaf4168f99966c1157a3e94201a7e8467ea4ec3c0252dc34243a46c7af4ba
title: Provider Engagement Action Plan Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-update-pec-action-plan-status.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-update-pec-action-plan-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a75f629386317061573c1c939e5d5bf9997a4120732333ed855e87818f44e67f
products:
  - Life Sciences
---

# Provider Engagement Action Plan Status

Output representation for the status update request.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`code`|Integer|The request response code.|
|`message`|String|The request response message.|

## Example


```nolang
{
        "code": 200,
        "message": "Status updated successfully."
        }
```

