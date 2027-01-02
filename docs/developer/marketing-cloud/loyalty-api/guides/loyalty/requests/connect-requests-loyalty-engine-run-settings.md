---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0964c24f979c86512e4e540662bfc41bb950a3687efc7857dee6e53a0b072e5
title: Loyalty Engine Run Settings Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-loyalty-engine-run-settings.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-loyalty-engine-run-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c234d8f63b3f1b9d2c8bd90fbfd113c07c03f0d7cc4e223a1a1e4aeec667323
products:
  - Loyalty Management
---

# Loyalty Engine Run Settings Input

Input representation of the loyalty engine settings to run simulation on the transaction journals.

## Root XML tag

`<loyaltyEngineRunSettingsRepresentation>`

## JSON example


```nolang
{
  "runSetting": {
    "isSimulation": true,
    "viewType": "DetailedView"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`isSimulation`|Boolean|Indicates whether to run a simulation on the transaction journals (`true`) or not (`false`). Default value is `false`.|Required for simulation otherwise optional.|55.0|
|`viewType`|String|View type for the transaction journal output. The default view is DetailedView.|Optional|66.0|

Valid values are:

-   DetailedView
-   SummaryView

