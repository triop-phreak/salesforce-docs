---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1e15ea402baadec70547644ca776a6d99e67113e3dc4f5f8b9dcf2892d7b2be
title: Phone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-phone.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-phone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1ae9b8b546dd2d15b50ddb469b963da3672e3e12b583b1dc561b79a1574c89e
products:
  - Service Cloud
---

# Phone

Represents information about a phone.

## Constructor

`new Phone(param)`

## Objects Where Used

- [`AgentConfigResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-agentconfigresult.md)

## Parameters

| Field        | Type   | Description                                                                                                                                |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| param        | object | Parameters associated with a phone.                                                                                                        |
| param.type   | string | The type of phone. Phone type value can be "SOFT_PHONE" or "DESK_PHONE".                                                                   |
| param.number | string | The phone number associated with this phone. This value is optional when the type is SOFT_PHONE and mandatory when the type is DESK_PHONE. |
