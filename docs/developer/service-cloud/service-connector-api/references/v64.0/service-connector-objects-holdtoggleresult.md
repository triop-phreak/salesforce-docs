---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c8ddf7da0a0fe9b4b796dc94702d13c281d2617335564889717d00049d33e47
title: HoldToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-holdtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-holdtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aff751ee24b95629cb5bbc62f6b6c224ef14b87a383ec098a2fcef88983e0c47
products:
  - Service Cloud
---

# HoldToggleResult

Represents the result when toggling the hold state for a call.

## Constructor

`new HoldToggleResult(param)`

## Functions Where Used

- [`conference()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-conference.md)
- [`hold()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-holdcall.md)
- [`resume()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-resume.md)
- [`swap()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-swap.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-base-publishevent.md)

## Parameters

| Field                    | Type              | Description                                                                                            |
| ------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------ |
| param                    | object            | The hold toggle result.                                                                                |
| param.isThirdPartyOnHold | boolean           | Indicates whether a transferred call is on hold.                                                       |
| param.isCallMerged       | boolean           | Indicates whether a consult call has been merged with a multiparty call.                               |
| param.isCustomerOnHold   | boolean           | Indicates whether the customer call is on hold.                                                        |
| param.calls              | Array.<PhoneCall> | Optional. A list of phone calls associated with this result. Required if Multiparty Calls are enabled. |
