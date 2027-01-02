---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15dd80ef8f8c95111b7d664485d0711544ae3909db1aa15cc959b7b59c12ea56
title: HoldToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-holdtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-holdtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce9681636a81ab4a2c7e2b88507a4d9fe29d0e1a698905dbd012e4a5352201fc
products:
  - Service Cloud
---

# HoldToggleResult

Represents the result when toggling the hold state for a call.

## Constructor

`new HoldToggleResult(param)`

## Functions Where Used

- [`conference()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-conference.md)
- [`hold()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-holdcall.md)
- [`resume()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-resume.md)
- [`swap()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-swap.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-base-publishevent.md)

## Parameters

| Field                    | Type    | Description                                                                                            |
| ------------------------ | ------- | ------------------------------------------------------------------------------------------------------ |
| param                    | object  | The hold toggle result.                                                                                |
| param.isThirdPartyOnHold | boolean | Indicates whether a transferred call is on hold.                                                       |
| param.isCallMerged       | boolean | Indicates whether a consult call has been merged with a multiparty call.                               |
| param.isCustomerOnHold   | boolean | Indicates whether the customer call is on hold.                                                        |
| param.calls              | Array   | Optional. A list of phone calls associated with this result. Required if Multiparty Calls are enabled. |
