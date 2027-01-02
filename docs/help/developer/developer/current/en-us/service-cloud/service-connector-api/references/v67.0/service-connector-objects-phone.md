---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd09461e35b48cdaccfb344fc44be16b40a84b62ed8263440b055d96a9aca3c6
title: Phone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-phone.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-phone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a74d4a16e8658c8534d4729c4e4b68d39ec51afe72c56e2d25e46a5144bdbf06
products:
  - Service Cloud
---

# Phone

Represents information about a phone.

## Constructor

`new Phone(param)`

## Objects Where Used

- [`AgentConfigResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-agentconfigresult.md)

## Parameters

| Field        | Type   | Description                                                                                                                                |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| param        | object | Parameters associated with a phone.                                                                                                        |
| param.type   | string | The type of phone. Phone type value can be "SOFT_PHONE" or "DESK_PHONE".                                                                   |
| param.number | string | The phone number associated with this phone. This value is optional when the type is SOFT_PHONE and mandatory when the type is DESK_PHONE. |
