---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 516ff71408d2675e7c1cadabac6373585548ac81b0ac7aa8c5dcb981d2db24dc
title: HoldToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-holdtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-holdtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31386968cf34a3257b249d04196463bc89940f61930c9f7dd28f3cfb4ff2dca5
products:
  - Service Cloud
---

# HoldToggleResult

Represents the result when toggling the hold state for a call.

## Constructor

`new HoldToggleResult(param)`

## Functions Where Used

- [`conference()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-conference.md)
- [`hold()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-holdcall.md)
- [`resume()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-resume.md)
- [`swap()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-swap.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-base-publishevent.md)

## Parameters

| Field                    | Type                    | Description                                                                                            |
| ------------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------ |
| param                    | object                  | The hold toggle result.                                                                                |
| param.isThirdPartyOnHold | boolean                 | Indicates whether a transferred call is on hold.                                                       |
| param.isCallMerged       | boolean                 | Indicates whether a consult call has been merged with a multiparty call.                               |
| param.isCustomerOnHold   | boolean                 | Indicates whether the customer call is on hold.                                                        |
| param.calls              | Array.&lt;PhoneCall&gt; | Optional. A list of phone calls associated with this result. Required if Multiparty Calls are enabled. |
