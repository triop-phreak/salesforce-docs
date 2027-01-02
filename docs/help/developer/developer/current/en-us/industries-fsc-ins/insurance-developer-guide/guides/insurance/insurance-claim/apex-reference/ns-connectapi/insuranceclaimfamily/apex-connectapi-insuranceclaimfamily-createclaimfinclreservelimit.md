---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6054d6f06acdba1af9153c408a7bc8cbe897ed6c325e80c46afa32cf6235f05c
title: CreateClaimFinclReserveLimit(CreateClaimFinclReserveLimitInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-createclaimfinclreservelimit.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-createclaimfinclreservelimit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 464bd3a093ba9af004362ddc0de47c87cdb256f6904eb62577930be818e6552d
products:
  - Insurance
---

# `CreateClaimFinclReserveLimit(CreateClaimFinclReserveLimitInput)`

Create a setup-time claim financial reserve limit for an org or a product, for Loss or Expense.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ClaimFinclReserveLimitRepresentation CreateClaimFinclReserveLimit(ConnectApi.ClaimFinclReserveLimitInputRepresentation CreateClaimFinclReserveLimitInput)`



## Parameters

**_CreateClaimFinclReserveLimitInput_**

-   Type: [`ConnectApi.ClaimFinclReserveLimitInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-claim-fincl-reserve-limit.md)
-   Input representation for creating a claim reserve limit.

## Return Value

Type: [`ConnectApi.ClaimFinclReserveLimitRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-claim-fincl-reserve-limit.md)

## Example

This is a sample code to create a claim reserve limit from Apex.


```apex
public with sharing class CreateClaimFinclReserveLimitCallable implements System.Callable {
    public Object call(String action, Map<String, Object> args) {
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        if (action == 'createClaimFinclReserveLimit') {
            ConnectApi.ClaimFinclReserveLimitInputRepresentation reserveLimitInput =
                new ConnectApi.ClaimFinclReserveLimitInputRepresentation();
            reserveLimitInput.name = (String) inputMap.get('name');
            reserveLimitInput.enforcementMode = (String) inputMap.get('enforcementMode');
            reserveLimitInput.scopeType = (String) inputMap.get('scopeType');
            reserveLimitInput.reserveType = (String) inputMap.get('reserveType');
            reserveLimitInput.reserveAmount = (Double) inputMap.get('reserveAmount');
            reserveLimitInput.referenceRecordId = (String) inputMap.get('referenceRecordId');
            reserveLimitInput.effectiveStartDate = (String) inputMap.get('effectiveStartDate');
            reserveLimitInput.effectiveEndDate = (String) inputMap.get('effectiveEndDate');
            reserveLimitInput.description = (String) inputMap.get('description');
            reserveLimitInput.isActive = (Boolean) inputMap.get('isActive');

            return ConnectApi.InsuranceClaimFamily.CreateClaimFinclReserveLimit(reserveLimitInput);
        }
        return null;
    }
}
```

