---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebdce4608b517a9554cb47daa18e5ed107acab5ef6e9f900b021dca88f8d5b01
title: Add Default Coverage Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_default_coverage_rules_607816.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_default_coverage_rules_607816.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6260b98e755df02c1c9b57743280cd9b2cc4a74febe8c6fcf73a5fd6b6216601
description: To specify when an optional coverage is selected by default, use default coverage rules. For example, for Roadside Assistance optional coverage in an Auto policy, you can create a rule that makes Roadside Assistance selected by default when Comprehensive coverage is selected.
products:
  - Insurance
release: "264"
---
# Add Default Coverage Rules

To specify when an optional coverage is selected by default, use default coverage rules. For example, for Roadside Assistance optional coverage in an Auto policy, you can create a rule that makes Roadside Assistance selected by default when Comprehensive coverage is selected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Users can manually deselect coverages selected by these rules.

The syntax for Default coverage rules is:

<productCode.attributeCode> <operator> < literal and/or function>

Here's what the example rule looks like:

AUTO.COMPREHENSIVE = TRUE

These services used in OmniScripts and Integration Procedures run Default Selected coverage rules:

- [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.")
    
    Runs these rules by default. No need to set any remote options.
- [InsProductService: runRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__runrules.htm&release=264.0.0&type=5 "Use this service to run rules on a product without repricing that product.")
    
    Set `runDefaultSelected` = `true`.

Default coverage rules run on the Quote UI when you:

- Add a root product.
- Add an insured item.