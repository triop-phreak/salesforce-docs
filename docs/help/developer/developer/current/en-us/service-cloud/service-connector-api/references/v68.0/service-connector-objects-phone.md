---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40fe5daad9907e2b065fa7129704d90d91e1e4046391a02be8f18d369045254d
title: Phone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-phone.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-phone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fa4b9ee33d622dc2523d4fa219017e7a930a32b75c686d408b9eadccbbe923f
products:
  - Service Cloud
---

# Phone

Represents information about a phone.

## Constructor

`new Phone(param)`

## Objects Where Used

- [`AgentConfigResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-agentconfigresult.md)

## Parameters

| Field        | Type   | Description                                                                                                                                |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| param        | object | Parameters associated with a phone.                                                                                                        |
| param.type   | string | The type of phone. Phone type value can be "SOFT_PHONE" or "DESK_PHONE".                                                                   |
| param.number | string | The phone number associated with this phone. This value is optional when the type is SOFT_PHONE and mandatory when the type is DESK_PHONE. |
