---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fa4ecfc738fdedfaf95c63c42098d764a38e2a6e1db0c2a5edfcc54f9b2c828
title: Variable Domains and Domain Restrictions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-variable-domains-and-domain-restrictions.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-variable-domains-and-domain-restrictions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b9ea5441d4bb5db98c5a4d3c3ba170747850c669b40facd79cc2c1b615d1eee
products:
  - Revenue Cloud
---

# Variable Domains and Domain Restrictions

A variable can have a fixed domain that defines a set of permitted values. You can specify the domain as a list of discrete values, a continuous range, or a combination.

## Variable Domains and Domain Restrictions

A variable can have a fixed domain that defines a set of permitted values. You can specify the domain as:

- A list of discrete values
- A continuous range
- A combination of ranges and discrete values

For more information, see domainComputation in [Variable Annotations](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-variable-annotations.md).

## Example

This example defines a `SwitchgearBay` type with three variables, each having a fixed domain.

- `BayType` can be one of the specified string values.
- `Bay_Number` can be any integer from 1 through 9 (inclusive).
- `Total_Power_Required_kW` can be any integer from 1 through 100000 (inclusive).

**note:** For string (picklist) variables, if you don't specify a `defaultValue` annotation and don't define a default in the Product Attribute Definition in Product Catalog Management (PCM), the configurator uses the first value in the domain as the initial value. In the example, `BayType` defaults to `"load"`. To set a different default, use the `defaultValue` annotation on the variable. To avoid inconsistent behavior at run time, use the same default value in CML as the default value you define in PCM.



```nolang
type SwitchgearBay {
  string BayType = ["load", "lv", "mv"];
  int Bay_Number = [1..9];
  int Total_Power_Required_kW = [1..100000];
}
```

## Default Domain for Decimal Variables

A decimal variable has a default domain of [-1073741823..1073741823]. If a calculated value falls outside the default domain, the constraint engine returns an error. For example, `Calculated value int 3300000000 is not in domain of TotalEventVolumePerMonthMB`.

To extend the default domain of decimal variables, add the `maxDecimal` property at the top of the constraint model CML file. For example, this property extends the default domain to 10,000,000,000.



```nolang
property maxDecimal = 10000000000;
```

You don't need to change the declaration of the decimal variable or its calculation.

The `maxDecimal` property has no maximum value. Follow these guidelines to set it.

- If you can estimate the largest result that a calculation produces, set `maxDecimal` to that value plus some headroom. Don't set it higher than your calculations require.
- If you can't estimate the largest result, leave `maxDecimal` unset. Set it only if the constraint engine returns a `Calculated value X is not in domain of Y` error, where X is greater than 1,073,741,823.
- Define explicit domains for input variables, especially variables that are multiplied together. Explicit input domains limit the range of calculated results.

In this example, `TotalEventVolumePerMonthMB` can produce values up to 3,100,000,000, which is outside the default domain. To cover the largest expected result with some headroom, set `maxDecimal` to 10,000,000,000. The input variables have explicit domains that limit the range of the calculated result.



```nolang
property maxDecimal = 10000000000;

type EventProcessing {
    int NoOfEventsPerProcessingCycleCadence = [0..10000000];
    int EventPayloadSz = [0..10000];
    int ProcessingCycle = [1..31];
    decimal(2) TotalEventVolumePerMonthMB = round((NoOfEventsPerProcessingCycleCadence * EventPayloadSz * ProcessingCycle) / 1000.0);
}
```
