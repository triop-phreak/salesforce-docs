---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf9f99f7860ba384935cb5716b8f19d3557b7f11a50ea7588ff0d463c7906edb
title: SharedCapabilitiesResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-sharedcapabilitiesresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-sharedcapabilitiesresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18e6a5970a5f0290bfd4476a2b27f0994e0562c7955498143ec1e3af38b62887
products:
  - Service Cloud
---

# SharedCapabilitiesResult

Represents the result type for the rep capabilities that are shared across partner telephony and Messaging.

## Constructor

`new SharedCapabilitiesResult(param)`

## Functions Where Used

- [`getSharedCapabilities()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getsharedcapabilities.md)

## Parameters

| Field                        | Type    | Description                                                                                                                                                                                                                                                                                                                                                     |
| ---------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                        | object  | Parameters associated with the shared capabilities result.                                                                                                                                                                                                                                                                                                      |
| param.debugEnabled           | boolean | Indicates whether the rep can download logs.                                                                                                                                                                                                                                                                                                                    |
| param.hasAgentAvailability   | boolean | Indicates whether the connector provides rep availability for phone book contacts or reps in the Messaging transfer rep list. If this parameter is `false`, Salesforce tries to calculate availability for contacts of type Agent and the value specified in `Contact.availability` is ignored.                                                                 |
| param.hasAutoAcceptEnabled   | boolean | Indicates whether the rep has auto accept enabled.                                                                                                                                                                                                                                                                                                              |
| param.hasContactSearch       | boolean | Indicates whether the vendor supports contact search.                                                                                                                                                                                                                                                                                                           |
| param.hasPendingStatusChange | boolean | Indicates whether the pending status change behavior is enabled.                                                                                                                                                                                                                                                                                                |
| param.hasQueueWaitTime       | boolean | Indicates whether Salesforce or the partner provider for telephony, Messaging, or Contact Center as a Service (CCaaS) calculates estimated wait time values. If this parameter is `false`, Salesforce calculates the estimated wait times. If this parameter is `true`, the partner provider calculates the estimated wait times. The default value is `false`. |
| param.hasSFDCPendingState    | boolean | Indicates whether Amazon Connect has sfdc_pending state.                                                                                                                                                                                                                                                                                                        |
| param.hasTransferToOmniFlow  | boolean | Indicates whether the voice call or Messaging session can be transferred to an Omni-Channel flow. The default value is `false`.                                                                                                                                                                                                                                 |

## Example

```javascript
new SharedCapabilitiesResult({
  hasContactSearch: true,
  hasAgentAvailability: true,
  hasQueueWaitTime: true,
  debugEnabled: true,
  hasTransferToOmniFlow: true,
});
```
