---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 850ed56ac9a28d677140f49c2dbc1460161913b3e6f8620366090f32bdd97154
title: Custom Integration Procedures for Adjustment Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_custom_ip_cal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_custom_ip_cal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d979735462391ac4eb9def64cc26cdd5b1294fe494489ee49b1b798c28cd1081
description: The standard expression set is designed to handle obligations within the Insurance Policy Limit context. There are instances where you need more specialized calculations. When you need to calculate Deductibles, Copays, Coinsurance, or Out-of-Pocket Maximum (OOPM) with custom logic, you can extend the calculation flow by using a custom Integration Procedure (IP).
products:
  - Insurance
release: "264"
---
# Custom Integration Procedures for Adjustment Calculations

The standard expression set is designed to handle obligations within the Insurance Policy Limit context. There are instances where you need more specialized calculations. When you need to calculate Deductibles, Copays, Coinsurance, or Out-of-Pocket Maximum (OOPM) with custom logic, you can extend the calculation flow by using a custom Integration Procedure (IP).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

A custom IP is particularly beneficial in ‌these situations:

- **External data:** The data required for your calculations is not always confined to standard data sets. For example, you might incorporate claimant or account data such as age, region, or employer group. This external data can significantly impact the calculation of deductibles, copays, coinsurance, or OOPM.
- **Advanced logic:** In certain scenarios, standard logic may not be sufficient. For example, you need to apply age-based coinsurance rebates or other complex rules.
- **Real-time consumption values:** In certain cases, the values required for calculations are dynamic and fetched in real time. This involves external APIs to access the latest information.

By using a custom IP, you can make sure that your calculations are precise and tailored to your specific needs, leveraging data and logic that go beyond the standard capabilities of the expression set. This flexibility is crucial for handling complex insurance scenarios and providing accurate results.

Before you create your custom Integration Procedure, make sure that you enable [Omnistudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US).

## Custom IP Workflow

Steps to create a custom IP for calculating adjustments:

1. Create an integration procedure. For example, IP\_CustomAdjustments.
    
    Your IP receives an input map that resembles this sample.
    
    ```json
    {
      "claimId": "801xx0000004Cc7GAE",
      "claimCoverageId": "1cxx0000004Cc7GAE",
      "claimedAmount": 1000,
      "benefitName": "Medical",
      "paymentDetailId": "0Rvxx0000004Cc7GAE",
      "PolicyLimitStandings": [
        {
          "insurancePolicyLimitId": "1TDxx0000004Cc7GAE",
          "category": "Deductible",
          "scope": "ClaimCoverage",
          "calcInitialAmount": 1000,
          "remainingAmount": 200
        },
        {
          "insurancePolicyLimitId": "1TDxx0000004Cc6GAE",
          "category": "Coinsurance",
          "scope": "ClaimCoverage",
          "calcInitialValue": 10
        },
        {
          "insurancePolicyLimitId": "1TDxx0000004Cc8GAE",
          "category": "OutOfPocketMax",
          "scope": "Policy",
          "calcInitialAmount": 6000,
          "remainingAmount": 300
        }
      ],
      "additionalFields": {
        "networkType": "InNetwork",
        "treatmentCategory": "Preventive"
      }
    }
    ```
    
    Your IP receives `additionalFields` only when you configure a field set on the Claim Coverage Payment Detail object and map it to a coverage product. For more details on including contextual data in additional fields, see [Contextual Data in Custom Calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_contextual_data_in_custom_calculations.htm&release=264.0.0&type=5 "When you configure a field set for a coverage product, fields from the field set become available in your custom expression set or Integration Procedure. Use the fields for context-aware adjustment calculations and limit processing.").
2. It fetches reference data:
    
    - The DOB from the Contact object to calculate age.
    - The address from the Account object to determine region.
3. Optionally, it invokes the Get Current Standings API to fetch the latest deductible, copay, coinsurance, and OOPM usage.
    
    - Use this API inside your IP if you want to retrieve the current deductible, OOPM, and other obligation balances.
    - This ensures your obligation calculation reflects the most recent consumption at the time of calculation.
    - If you don't invoke this API, your IP uses the values passed via the request or static configuration.
    - You can use other data extraction tools within the IP if the Get Current Standings API isn't ideal for the use case.
4. Implements obligation rules:
    
    - **Deductible**: Deducts the remaining deductible amount.
    - **Coinsurance**: Applies either the base or an adjusted rate. For example, apply a reduced coinsurance rate for claimants over the age of 75.
    - **OOPM**: Adjust obligations if the claimant has already reached the out-of-pocket maximum.
    - **Contextual routing:** Branches on values from the `additionalFields` map. For example, apply an in-network discount when `additionalFields.networkType` is InNetwork, or waive the copay for preventive services when `additionalFields.treatmentCategory` is Preventive.
5. Produces a consolidated JSON response that includes:
    
    - **insurancePolicyLimitTrackings:** Details of limit tracking.
    - **claimCovPaymentAdjustments:** Breakdown of payment adjustments.
    - Ensures that the adjustedAmount reflects the final payable amount after all obligations.

**Summary**

Ensure the output JSON format is exactly as shown below.

```json
{
  "result": {
    "adjustedAmount": 800,
    "adjustmentReason": "Deductible, Copay, Coinsurance, OutOfPocketMax",
    "insurancePolicyLimitTrackings": [
      {
        "insurancePolicyLimitId": "1TDxx0000004Cc7GAE",
        "category": "Deductible",
        "scope": "ClaimCoverage",
        "calcInitialAmount": 1000,
        "postedAmount": 200,
        "remainingAmount": 0,
        "totalUsedAmount": 500
      },
      {
        "insurancePolicyLimitId": "1TDxx0000004Cc6GAE",
        "category": "Coinsurance",
        "scope": "ClaimCoverage",
        "calcInitialValue": 1000,
        "postedAmount": 54.60,
        "totalUsedAmount": 300
      },
      {
        "insurancePolicyLimitId": "1TDxx0000004Cc8GAE",
        "category": "OutOfPocketMax",
        "scope": "Policy",
        "calcInitialAmount": 1000,
        "postedAmount": 200,
        "remainingAmount": 0,
        "totalUsedAmount": 6000
      }
    ],
    "claimCovPaymentAdjustments": [
      { "adjustedAmount": 200,   "adjustmentReason": "Deductible"    },
      { "adjustedAmount": 20,    "adjustmentReason": "Copay"         },
      { "adjustedAmount": 54.60, "adjustmentReason": "Coinsurance"   },
      { "adjustedAmount": 200,   "adjustmentReason": "OutOfPocketMax" }
    ]
  }
}
```

Populate `calcInitialValue` (Integer) instead of `calcInitialAmount` for Coinsurance tracking elements, as shown in the sample output.

## Use case: Obligations with Optional Current Standings

**Scenario**

- **Requested Amount:** $1,000
- **Deductible Remaining:** $200 (retrieved from the Get Current Standings API)
- **Coinsurance:** 7% (rebate applied, normally 10%)
- **Out-of-Pocket Maximum (OOPM):** Claimant has already used $5,700 out of the $6,000 cap.

**Calculation Steps**

1. Deductible application:
    
    - The remaining deductible of $200 is applied to the requested amount.
    - Requested amount after deductible: $1,000 - $200 = $800
2. Coinsurance application:
    
    - Apply the 7% coinsurance to the remaining amount.
    - Coinsurance amount: $800 \* 7% = $56
3. Out-of-Pocket Maximum (OOPM) consideration:
    
    - The remaining amount after deductible and coinsurance is considered for OOPM is $44.
    - Adjusted amount after coinsurance: $800 - $56 = $744
4. Final Amount:
    
    - Since the claimant has not reached the OOPM cap, the remaining $744 is covered and sent for payment.

**Output JSON sample:**

```json
{
  "result": {
    "adjustedAmount": 744,
    "adjustmentReason": "Deductible, Coinsurance",
    "insurancePolicyLimitTrackings": [
      {
        "insurancePolicyLimitId": "1TDxx0000004Cc7GAE",
        "category": "Deductible",
        "scope": "ClaimCoverage",
        "calcInitialAmount": 200,
        "postedAmount": 1000,
        "remainingAmount": 0,
        "totalUsedAmount": 200
      },
      {
        "insurancePolicyLimitId": "1TDxx0000004Cc6GAE",
        "category": "Coinsurance",
        "scope": "ClaimCoverage",
        "calcInitialValue": 7,
        "postedAmount": 1000,
        "totalUsedAmount": 56
      },
      {
        "insurancePolicyLimitId": "1TDxx0000004Cc8GAE",
        "category": "OutOfPocketMax",
        "scope": "Policy",
        "calcInitialAmount": 300,
        "postedAmount": 1000,
        "remainingAmount": 44,
        "totalUsedAmount": 5956
      }
    ],
    "claimCovPaymentAdjustments": [
      { "adjustedAmount": 200, "adjustmentReason": "Deductible"  },
      { "adjustedAmount": 56,  "adjustmentReason": "Coinsurance" }
    ]
  }
}
```

## Considerations

- **Optional API:** For accuracy, you can call the Get Current Standings API from within the IP. Use this API if you need real-time data on limit consumption.
- **Association:** During setup, associate your IP with the relevant policy coverages where the obligation logic is to be applied.