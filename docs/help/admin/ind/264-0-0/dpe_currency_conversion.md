---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e056b5fc210611e3a28f9649c7f5d0eeb0661cb2daf2c4ed7ce4c6efd61a3e1
title: Control Currency Conversion in Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_currency_conversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_currency_conversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90843dcae958587a90630b093ccdbdc64aa295ec7732fe199c1b5f2cb6506bf2
description: Choose how the Data Processing Engine handles currency fields when it processes multi-currency data. Convert all currency values to a single currency for consistent calculations, or keep each amount in its original currency to apply your own conversion logic. Set your preference once for a definition and run it the same way every time on the CRM Analytics or Data 360 runtime.
products:
  - Cross Cloud
release: "264"
---
# Control Currency Conversion in Definitions

Choose how the Data Processing Engine handles currency fields when it processes multi-currency data. Convert all currency values to a single currency for consistent calculations, or keep each amount in its original currency to apply your own conversion logic. Set your preference once for a definition and run it the same way every time on the CRM Analytics or Data 360 runtime.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Use Cases

- Manufacturing (Rebate Calculations): Rebate computations often involve transactions across multiple currencies. Choose whether to convert currency before aggregation for rebate calculations to match your business logic.
- Billing and Accounting: In financial use cases, some organizations retain the original currency values for reporting, and others convert them to a standard corporate currency. Currency conversion helps your data comply with accounting and financial-reporting rules.

## Considerations

- Currency conversion applies only when your Salesforce org has multi-currency enabled and your definition uses the CRM Analytics or Data 360 runtime.
- The On-Demand Processing runtime and Data Preview don't support currency conversion
- Currency conversion isn't supported for standard Salesforce object fields, Data 360 fields, and CRM Analytics datasets with a currency data type.
- The conversion of currency fields applies to fields in Salesforce objects, data lake objects, data model objects, and calculated insights objects.

- **[How Currency Conversion Works in Each Runtime](https://help.salesforce.com/s/articleView?id=ind.dpe_currency_conversion_working.htm&release=264.0.0&type=5)**  
    The runtime your definition uses and the currency conversion setting together determine whether CRM Analytics or Data 360 converts currency values or keeps them in their original currency.
- **[Configure Currency Conversion for a Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_configure_currency_conversion.htm&release=264.0.0&type=5)**  
    Set the currency conversion preference for a definition in the Data Processing Engine builder. Turn conversion on to consolidate amounts into a single currency, or turn it off to keep the original currencies. For the Data 360 runtime, select the target currency.

#### See Also

- [Enable Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency.htm&language=en_US)
- [Preserve Original Currency Values for Salesforce Direct Data](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_direct_data_preserve_currency.htm&language=en_US)