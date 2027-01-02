---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66227f0e469ba1d3eee296f914e8be7160fbe064e01c4762883a600b39281dbc
title: Cost Calculation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-cost-calculation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-cost-calculation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32f69f25bda6fae8af5d65ed25b1131eddd8f74dae97545ee124b8f93690f6dd
products:
  - Insurance
---

# Cost Calculation Input

Input representation of the request to calculate brokerage cost.

## JSON Example

This is an example to calculate the premium for insurance rate plan line items and returns the calculated amounts in the response.



```nolang
{
  "action": "calculate",
  "expressionSetName": "expressionSetName",
  "ratePlanLineItems": [
    {
      "id": "1CdSB0000001S2H0AU",
      "rate": 300,
      "enrollmentCount":3
    }
  ]
}
```

This is an example to rollup the existing premium, fee, and premium-equivalent amounts from the insurance rate plan to the insurance coverage and insurance policy. The `rollup` action uses the values saved on the insurance rate plan line items and insurance rate plans, so the request doesn't include `ratePlanLineItems`.



```nolang
{
 "action": "rollup",
 "expressionSetName": "expressionSetName"
}
```

This is an example to recalculate and save the premium for insurance rate plan line items.



```nolang
{
  "action": "save",
  "expressionSetName": "expressionSetName",
  "ratePlanLineItems": [
    {
      "id": "1CdSB0000001S2H0AU",
      "feeAmount": 1234,
      "premiumAmount": 1234,
      "totalPremiumAmount": 1234
    }
  ]
}
```

## Properties

| Name                 | Type                        | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Required or Optional | Available Version |
| -------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `action`             | String                      | Action for processing `RatePlanLineItems`. Valid values are:<ul><li>`calculate`: Calculates the premium for the specified `ratePlanLineItems` and returns it in the output.</li><li>`rollup`: Rolls up the persisted insurance rate plan line item and insurance rate plan amounts to the insurance coverage and insurance policy. Ignores any `ratePlanLineItems` values if specified in the request body and uses the persisted values for the rollup.</li><li>`save`: Recalculates and saves the rate plan item amount.</li></ul> | Optional             | 63.0              |
| `expressionSet​Name` | String                      | Name of the expression set for cost calculation. If not specified, the value from the `InsPolicyManagementConfig` setup object is taken.                                                                                                                                                                                                                                                                                                                                                                                             | Optional             | 63.0              |
| `ratePlan​LineItems` | List\<Map\<String, Object>> | List of insurance rate plan line items to include for calculation. Items with an `id` represent existing records. Items without an `id` are draft records. When `action` is `calculate`, premiums for draft records are calculated and returned without being saved. Use `referenceId` to correlate draft records with their calculated premiums in the response. Applies when `action` is `calculate`.                                                                                                                              | Optional             | 63.0              |
