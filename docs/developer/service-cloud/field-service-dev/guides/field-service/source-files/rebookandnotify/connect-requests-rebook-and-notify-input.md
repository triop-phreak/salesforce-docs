---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 975c402b08859a3c295c26ab0dd9fe86e5f5838154de33f6e2f41ff82ce7cb04
title: Rebook And Notify Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/rebookandnotify/connect-requests-rebook-and-notify-input.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/connect-requests-rebook-and-notify-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea51cc79bf9283c22aaf001c33b0b3824dcf4d0721c9d2391d09e586e4c9b8a8
products:
  - Field Service
---

# Rebook And Notify Input

Input representation for the rebooking and notifying.

## JSON Example

```nolang
{
  "flowDefinitionId": "3015g0000008XYZAA2",
  "operationType": "UpdateObj",
  "serviceAppointmentId": "08p5g0000004AbCEAU"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowDefinitionID`|String|The ID of the FlowDefinition object.|Required|64.0|
|`operationType`|String|Defines the type of operation. Possible values are:<ul><li>`CreateObj`</li><li>`DeleteObj`</li><li>`Invalid`</li><li>`UpdateObj`</li></ul>|Required|64.0|
|`serviceAppointmentId`|String|The ID of the service appointment that needs rescheduling.|Required|64.0|

