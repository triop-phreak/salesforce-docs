---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4775e4e8052b5b03fbd8e9d091a04858ef0de7dae48c8e06f8a66f8c6ca80a80
title: Rebook and Notify Customer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/rebookandnotify/connect-resources-field-srvc-rebook-and-notify.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/connect-resources-field-srvc-rebook-and-notify.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f867a2c2a113560c33ca0498eb1139869135645b0bb825fbe10fd02b66451b8
products:
  - Field Service
---

# Rebook and Notify Customer

Rebook service appointments and notify the end customer for Agentforce Scheduling for Field Service.

## Resource

```nolang
/connect/field-service/rebookNotifyAgentforceSchedulingFS
```

## Resource Example

```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/field-service/rebookNotifyAgentforceSchedulingFS
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example

```nolang
{
  "flowDefinitionId": "3015g0000008XYZAA2",
  "operationType": "UpdateObj",
  "serviceAppointmentId": "08p5g0000004AbCEAU"
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowDefinitionID`|String|The ID of the FlowDefinition object.|Required|64.0|
|`operationType`|String|Defines the type of operation. Possible values are:<ul><li>`CreateObj`</li><li>`DeleteObj`</li><li>`Invalid`</li><li>`UpdateObj`</li></ul>|Required|64.0|
|`serviceAppointmentId`|String|The ID of the service appointment that needs rescheduling.|Required|64.0|

## Response Body for POST

[Rebook And Notify](https://developer.salesforce.com/docs/service/field-service-dev/guide/connect-responses-rebook-and-notify.md)

