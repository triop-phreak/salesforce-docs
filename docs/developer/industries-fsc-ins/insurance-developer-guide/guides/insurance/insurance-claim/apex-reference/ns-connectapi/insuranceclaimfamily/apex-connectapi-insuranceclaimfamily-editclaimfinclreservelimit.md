---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc25a3bd447e814de0ee009330d9d64a45772fd84067a07b63f7b581c31a5e9c
title: EditClaimFinclReserveLimit(EditClaimFinclReserveLimitInput, claimFinclReserveLimitId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-editclaimfinclreservelimit.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-editclaimfinclreservelimit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ac8f4b430d3f599ccd8e6d5a36cea930c152a8a4cb5101e91a760e29eb48e17
products:
  - Insurance
---

# `EditClaimFinclReserveLimit(EditClaimFinclReserveLimitInput, claimFinclReserveLimitId)`

Edit a claim reserve limit record. You can’t change the effective start or end date after the reserve limit record has consumption details. You can’t deactivate a reserve limit with existing consumption. The reserve amount can’t be less than the amount already consumed.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.EditClaimFinclReserveLimitRepresentation EditClaimFinclReserveLimit(ConnectApi.EditClaimFinclReserveLimitInputRepresentation EditClaimFinclReserveLimitInput, String claimFinclReserveLimitId)`



## Parameters

**_EditClaimFinclReserveLimitInput_**

-   Type: [`ConnectApi.EditClaimFinclReserveLimitInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-edit-claim-fincl-reserve-limit.md)
-   Input representation for editing a claim reserve limit record.

**_claimFinclReserveLimitId_**

-   Type: String
-   ID of the claim reserve limit record to update.

## Return Value

Type: [`ConnectApi.EditClaimFinclReserveLimitRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-edit-claim-fincl-reserve-limit.md)

## Example

This is a sample example to update a claim reserve limit from Apex.


```apex
public with sharing class EditClaimFinclReserveLimitCallable implements System.Callable {
    public Object call(String action, Map<String, Object> args) {
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        if (action == 'editClaimFinclReserveLimit') {
            String claimFinclReserveLimitId = (String) inputMap.get('claimFinclReserveLimitId');
            ConnectApi.EditClaimFinclReserveLimitInputRepresentation reserveLimitInput =
                new ConnectApi.EditClaimFinclReserveLimitInputRepresentation();
            reserveLimitInput.name = (String) inputMap.get('name');
            reserveLimitInput.enforcementMode = (String) inputMap.get('enforcementMode');
            reserveLimitInput.reserveAmount = (Double) inputMap.get('reserveAmount');
            reserveLimitInput.effectiveStartDate = (String) inputMap.get('effectiveStartDate');
            reserveLimitInput.effectiveEndDate = (String) inputMap.get('effectiveEndDate');
            reserveLimitInput.changeDescription = (String) inputMap.get('changeDescription');
            reserveLimitInput.isActive = (Boolean) inputMap.get('isActive');

            return ConnectApi.InsuranceClaimFamily.EditClaimFinclReserveLimit(
                reserveLimitInput, claimFinclReserveLimitId);
        }
        return null;
    }
}
```

