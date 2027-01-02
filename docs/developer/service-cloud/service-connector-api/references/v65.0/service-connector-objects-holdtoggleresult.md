---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ddcdb580953ba7caaa870818c0dbcb6f06339dd3cbf6917d0838bde6bc3d1e6
title: HoldToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-holdtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-holdtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 793aa044c462d5826bb9c0143b597923c57dc69c30ee882bdda2bc8a5a6c7be6
products:
  - Service Cloud
---

# HoldToggleResult

Represents the result when toggling the hold state for a call.

## Constructor

`new HoldToggleResult(param)`

## Functions Where Used

- [`conference()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-conference.md)
- [`hold()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-holdcall.md)
- [`resume()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-resume.md)
- [`swap()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-swap.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-base-publishevent.md)

## Parameters

| Field                    | Type                    | Description                                                                                            |
| ------------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------ |
| param                    | object                  | The hold toggle result.                                                                                |
| param.isThirdPartyOnHold | boolean                 | Indicates whether a transferred call is on hold.                                                       |
| param.isCallMerged       | boolean                 | Indicates whether a consult call has been merged with a multiparty call.                               |
| param.isCustomerOnHold   | boolean                 | Indicates whether the customer call is on hold.                                                        |
| param.calls              | Array.&lt;PhoneCall&gt; | Optional. A list of phone calls associated with this result. Required if Multiparty Calls are enabled. |
