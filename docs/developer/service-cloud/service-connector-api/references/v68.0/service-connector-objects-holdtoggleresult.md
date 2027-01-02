---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6191f9eb8e8ba021042fee8e8647cd4aee3105cf421224d9e7b466760b65baa8
title: HoldToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-holdtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-holdtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf4bb68e39d5676918c5971897006d9eaadc03c50fed1665917a74c58356201e
products:
  - Service Cloud
---

# HoldToggleResult

Represents the result when toggling the hold state for a call.

## Constructor

`new HoldToggleResult(param)`

## Functions Where Used

- [`conference()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-conference.md)
- [`hold()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-holdcall.md)
- [`resume()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-resume.md)
- [`swap()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-swap.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.md)

## Parameters

| Field                    | Type    | Description                                                                                            |
| ------------------------ | ------- | ------------------------------------------------------------------------------------------------------ |
| param                    | object  | The hold toggle result.                                                                                |
| param.isThirdPartyOnHold | boolean | Indicates whether a transferred call is on hold.                                                       |
| param.isCallMerged       | boolean | Indicates whether a consult call has been merged with a multiparty call.                               |
| param.isCustomerOnHold   | boolean | Indicates whether the customer call is on hold.                                                        |
| param.calls              | Array   | Optional. A list of phone calls associated with this result. Required if Multiparty Calls are enabled. |
