---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5967b2780ae9d3cf96f5d7f9269a2ccbd43b453055d8fdae5bc0a016817e401d
title: Frequency Cadence Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-frequency-cadence-options.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-frequency-cadence-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f58f6b0eda9cc5c1f59724da4f1a458787ada90478e81bf34554bafadf7da523
products:
  - Revenue Cloud
---

# Frequency Cadence Options

Input representation of the frequency cadence options for an invoice scheduler.

## JSON Example


```nolang
  "frequencyCadenceOptions": {
        "recurringSubType" : "Every",
        "recursOn" : "First",
        "recursOnDay" : "Sunday",
        "shouldExcludeWkendAndHldy": true
    }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`recurring​Sub​Type`|String|Subtype of the recurring frequency for the invoice run. Valid values are `Every`—Specifies if the invoice scheduler must generate the invoices on a recurring frequency on a specific cadence. Use this value to generate invoices on a specific day of the month. For example, you can specify that the invoice scheduler must generate the invoices every first Monday of the month; or `SpecificDate`—Specifies if the invoice scheduler must generate the invoices on a recurring frequency on a specific date. Use this value to generate invoices on a monthly basis on a specific date.|Required if the `frequency​Cadence` property is set to `Monthly`.|62.0|
|`recurs​On`|String|Cadence that specifies when the invoice scheduler must generate the invoices on a recurring frequency. For example, you can specify that the invoice scheduler must generate the invoices every first Monday of the month. Valid values are `First`, `Second`, `Third`, `Fourth`, or `Last`.|Required if the `frequency​Cadence` property is set to `Monthly`.|62.0|
|`recursOn​Date`|String|Date when the invoice scheduler must generate the invoices on a specific date. The supported values are 1 through 28—Specify any date from 1 through 28, `L`—Specifies that the invoice scheduler must generate the invoices on the last day of the month, `L-1`—Specifies that the invoice scheduler must generate the invoices on the second to last day of the month, or `L-2`—Specifies that the invoice scheduler must generate the invoices on the third to last day of the month.|Required if the `recurring​Sub​Type` property is set to `SpecificDate`.|62.0|
|`recursOn​Day`|String|Day of the week when the invoice scheduler must generate the invoices on a recurring frequency. For example, you can specify that the invoice scheduler must generate the invoices every Monday or every first Monday of a month. Valid values are `Sunday`, `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, or `Saturday`.|Required if the `frequency​Cadence` property is set to `Weekly` or `Monthly`.|62.0|
|`should​Exclude​Wkend​AndHldy`|Boolean|Indicates whether to exclude weekends and holidays from the billing schedule (`true`) or not (`false`).|Required if the `frequency​Cadence` property is set to `Monthly`.|62.0|

