---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8d5913fcc270508095100ccd17dc7cb7789e25b6672ace4a323961b384f0f47
title: Phone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-phone.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-phone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ca7a1b744a90c0b3908d49a039651b2d65ecb5286f401247980a80d5aacffca
products:
  - Service Cloud
---

# Phone

Represents information about a phone.

## Constructor

`new Phone(param)`

## Objects Where Used

- [`AgentConfigResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-agentconfigresult.md)

## Parameters

| Field        | Type   | Description                                                                                                                                |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| param        | object | Parameters associated with a phone.                                                                                                        |
| param.type   | string | The type of phone. Phone type value can be "SOFT_PHONE" or "DESK_PHONE".                                                                   |
| param.number | string | The phone number associated with this phone. This value is optional when the type is SOFT_PHONE and mandatory when the type is DESK_PHONE. |
