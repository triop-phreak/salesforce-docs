---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a51b3c1c76c11527c8ca6e4f6c6448d6766ef71785cfff99ba588b0211592e0a
title: Add Required Coverage Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_required_coverage_rules_607787.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_required_coverage_rules_607787.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8429d6286675d236512ad216c538d196ac7b8fc8d4911a76b5e0bc9d0b426b8a
description: You can create rules that describe the situations where some insurance policies require a specific optional coverage. For example, an Auto policy requires Collision Deductible Waiver coverage when Comprehensive coverage is selected.
products:
  - Insurance
release: "264"
---
# Add Required Coverage Rules

You can create rules that describe the situations where some insurance policies require a specific optional coverage. For example, an Auto policy requires Collision Deductible Waiver coverage when Comprehensive coverage is selected.

The syntax for required coverage rules is:

<productCode.attributeCode> <operator> < literal and/or function>

Here's what the example rule looks like:

![Required coverage with eligibility rule expression highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/optionalcoveragerequiredcoveragerule.jpg)

The following services used in OmniScripts and Integration Procedures run required coverage rules.

- [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.")
    
    Runs these rules by default. No need to set any remote options.
- [InsProductService: runRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__runrules.htm&release=264.0.0&type=5 "Use this service to run rules on a product without repricing that product.")
    
    Set `runRequiredCoverage` = `true`.

Required coverage rules are also run on the Quote UI when you add a root product.

To learn more, see [Single Root Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_single_root_quoting_612298.htm&release=264.0.0&type=5 "You can configure quotes directly in the Quote object, without any need to go through an OmniScript flow.").