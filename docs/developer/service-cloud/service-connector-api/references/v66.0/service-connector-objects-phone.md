---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3143360cd632f7e3b796ac7c6837f1092af6e4b5e595d4ae9f838956730f8289
title: Phone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-phone.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fae44201aa9dee4bb9f91ec9b7b5675ce96a374e397d0148627a4ecdeb97cf9f
products:
  - Service Cloud
---

# Phone

Represents information about a phone.

## Constructor

`new Phone(param)`

## Objects Where Used

- [`AgentConfigResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-agentconfigresult.md)

## Parameters

| Field        | Type   | Description                                                                                                                                |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| param        | object | Parameters associated with a phone.                                                                                                        |
| param.type   | string | The type of phone. Phone type value can be "SOFT_PHONE" or "DESK_PHONE".                                                                   |
| param.number | string | The phone number associated with this phone. This value is optional when the type is SOFT_PHONE and mandatory when the type is DESK_PHONE. |
