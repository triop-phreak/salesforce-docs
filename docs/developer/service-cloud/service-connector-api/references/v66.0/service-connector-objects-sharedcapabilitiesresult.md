---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3338b6d1621594e855cdfb3195a9e526af29168c3d79feff18a5f19ae72e509f
title: SharedCapabilitiesResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-sharedcapabilitiesresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-sharedcapabilitiesresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 709e7956b243ee19af80220d36c792006363de865a809a36e69076f1abacf26f
products:
  - Service Cloud
---

# SharedCapabilitiesResult

Represents the result type for the rep capabilities that are shared across partner telephony and Messaging.

## Constructor

`new SharedCapabilitiesResult(param)`

## Functions Where Used

- [`getSharedCapabilities()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getsharedcapabilities.md)

## Parameters

| Field                        | Type    | Description                                                                                                                                                                                                                                                                   |
| ---------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                        | object  | Parameters associated with the shared capabilities result.                                                                                                                                                                                                                    |
| param.debugEnabled           | boolean | Indicates whether the rep can download logs.                                                                                                                                                                                                                                  |
| param.hasAgentAvailability   | boolean | Indicates whether the connector provides rep availability for phone book contacts or reps in the Messaging transfer rep list. If `false`, Salesforce tries to calculate availability for contacts of type Agent and the value specified in `Contact.availability` is ignored. |
| param.hasAutoAcceptEnabled   | boolean | Indicates whether the rep has auto accept enabled.                                                                                                                                                                                                                            |
| param.hasContactSearch       | boolean | Indicates whether the vendor supports contact search.                                                                                                                                                                                                                         |
| param.hasPendingStatusChange | boolean | Indicates whether the pending status change behavior is enabled.                                                                                                                                                                                                              |
| param.hasQueueWaitTime       | boolean | Indicates whether Salesforce or the partner provider calculates estimated wait time values. If `false`, Salesforce calculates estimated wait times. If `true`, the partner provider calculates them. The default value is `false`.                                            |
| param.hasSFDCPendingState    | boolean | Indicates whether Amazon Connect has sfdc_pending state.                                                                                                                                                                                                                      |
| param.hasTransferToOmniFlow  | boolean | Indicates whether the voice call or Messaging session can be transferred to an Omni-Channel flow. The default value is `false`.                                                                                                                                               |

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
