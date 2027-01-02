---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7e5e31f8c250987bbb9ab2e323af4e9b6b5c414e7bff186d7b32150e451f5ec
title: Manual Inputs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/sp9-promotion-creation-workflow-steps/manual-inputs.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/manual-inputs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6d7ad7f0590cf7a380e1852e1f3c5e9b3b4ea24d0a9ccdcd5e4f7edd84fcc90
products:
  - Consumer Goods
---

# Manual Inputs

This section provides information about manual inputs.

## handleManualInputs2

-   Description: Handles the list of manual inputs provided.
-   Classname: Promotion2BoApiCoreWorkflowSteps
-   Method: `handleManualInputs`

|Property|Description|Required or Optional|
|--------|-----------|--------------------|
|`.KPI`|Strings with 80 characters. Specifies the KPI Name to set.|Required|
|`.Value`|Numeric value. Value to set to the KPI.|Required|
|`.Product`|Product ID to set the KPI Value to. If not set, the KPI value is set as total for the promotion or tactic. The product ID can be specified as an SFDC ID or an external ID.|Required|

Workflow to set manual inputs on product, tactic, and promotion level.

**Sample Request**


```nolang
{
    // Promotion information
    Id: "Promo1ExternalId",
    // .. rest of Promotion input attributes
    ManualInputs: [
        {
            KPI: "ProPlanSpend",                // Name of the KPI
            Product: "HiChoc",                  // Product to apply the KPI, external id of the product level
            Value: 1234                         // Value of the KPI
        }
    ],
    Tactics: [
        {
            // Tactic Information
            Id: "Tactic1ExternalId",
            // .. rest of Tactic input attributes
            ManualInputs: [
                {
                    KPI: "ProPlanSpend",
                    Product: "HiChoc",
                    Value: 1234
                }
            ]
        }
    ]
}
```

