---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2697ee93c74fafe59965594a4345a8ae171def67ce4ad81965b4acc7a51115ab
title: Lookup of Multiple Input Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_multi_input_lookup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_multi_input_lookup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ae171a25d5425588960ede8fe098bd545a8d1f5e90bd237dca370e6832a92f9
description: When you add a lookup table to an expression set version that is associated with a context definition, you can map the table’s input variables to list variables from the definition. With this mapping, you can look up multiple values in the list variable at the same time and get their corresponding output values.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Lookup of Multiple Input Values

When you add a lookup table to an expression set version that is associated with a context definition, you can map the table’s input variables to list variables from the definition. With this mapping, you can look up multiple values in the list variable at the same time and get their corresponding output values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note Only users with the Rule Engine Advanced Designer permission set can map lookup table variables to list variables.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example Donisha, a rule designer, wants to design an expression set version to calculate the discounted price on certain items in an apparel catalog. Here’s how she configures the expression set:

- Creates an expression set that’s associated with a context definition that has tags. The tags store various details related to apparel.
- Creates a decision matrix named Apparel\_Price to look up the price of an apparel item based on the item’s size, brand, and fabric.
- Adds a lookup table step to the expression set version and selects the decision matrix.
- Adds a calculation step to perform further calculation on the prices retrieved from the lookup table step.

The matrix column names are imported into the version as the version’s local resources.

![Lookup table variables showing in Resource Manager under local resources.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bulk_lookup_example1.png)

To get the prices of multiple apparel items from the lookup table simultaneously, Donisha maps the table’s variables to list variables from the ApparelCatalog context definition that’s associated with the expression set. She knows that the mapping is successful when the local variables that are imported from the lookup table are removed from the resources list.

![Lookup table variables mapped to list variables from associated context definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bulk_lookup_example2.png)

The calculation step takes the corresponding prices for the inputs from the lookup table and calculates the revised prices at a discount of 15%. The revised price is written back to the context definition associated with the Price tag.

![Calculation step to perform mathematical operations on results from list variable lookup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bulk_lookup_example3.png)

To test whether the steps worked as expected, Donisha simulates the expression set version.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note To simulate expression set versions that use list variables in the steps, use the Advanced input mode to enter your inputs in JSON format.

Here’s how Donisha simultaneously passes two sets of input values for the mapped list variables to the expression set version.

```
{
  "ApparelCatalog": [
    {
      "Size": "L",
      "Fabric": "Wool",
      "Brand": "ABC",
      "Name": "Sweater"
    },
    {
      "Size": "S",
      "Fabric": "Denim",
      "Brand": "NA",
      "Name": "Dress"
    }
  ]
}
```

When the version is simulated, it generates the results for the two sets of inputs for both the lookup table step and the calculation step.

![Simulation results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bulk_lookup_example4.png)![List showing simulation details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bulk_lookup_example5.png)