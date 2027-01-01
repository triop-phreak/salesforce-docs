---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51fcff9e407434564c8e2c0ab11c3a10c2faa3e108b74e1b381697c14366eed6
title: Configure Fallback Pricing for Attribute-Based Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cme_configure_fallback_pricing_for_attribute_based_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cme_configure_fallback_pricing_for_attribute_based_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd6e3e6a9e3b6c8b094ae89b77bd3bae6b0388f94d3d7b124a48262f07a9c868
description: Use Business Rules Engine (BRE) to set the pricing matrix for Attribute-Based Pricing and it applies a fallback price if no matching value is found.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Fallback Pricing for Attribute-Based Pricing

Use Business Rules Engine (BRE) to set the pricing matrix for Attribute-Based Pricing and it applies a fallback price if no matching value is found.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

By default, the fallback price is the matrix output variable's default value, or 0 if none is set. If you need the Enterprise Product Catalog (EPC) price to be the fallback, adjust your rule configuration.

Here's how to configure it:

## Set a Unique Matrix Default

Assign a distinct default value, like -999, to the matrix's output variable. This unique value acts as a clear signal that no direct match was found in the lookup table, as it'll never be a legitimate price. See the unique default value for the matrix output variable as it appears.

![Unique Matrix Default](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/uniquematrixdefault.png)

## Implement a Conditional Logic Block

After the matrix lookup, add a rule. If the price returned from the matrix isn't your unique default, use that price. Otherwise (if it's your unique default), it means no match was found, so fetch and apply the EPC price as the fallback. See the conditional logic block as it appears.

![Impement Conditional Logic Block](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/implementconditionallogicblock.png)