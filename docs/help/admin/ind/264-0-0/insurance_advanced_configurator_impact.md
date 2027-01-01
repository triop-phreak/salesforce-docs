---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b904c47436d022ae47975cadf23c122681b4ebff22b7dea0cffc2e34a1c8a2d
title: Understand Impact on Existing Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_advanced_configurator_impact.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_impact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81abe3415b2c1bab19aff14caec10dfae1091949d1b52eca5b7293daced8c946
description: Before you enable Constraint Rules Engine, review how it affects quotes created before and after enablement.
products:
  - Insurance
release: "264"
---
# Understand Impact on Existing Quotes

Before you enable Constraint Rules Engine, review how it affects quotes created before and after enablement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions of Revenue Cloud where Product Configurator is enabled</td></tr></tbody></table>

When you enable Constraint Rules Engine (CRE) in Revenue Settings, Product Configurator begins using CRE to process configuration rules on new quotes. Quotes created before CRE was enabled don’t run CRE rules unless you migrate those rules to CML.

Best Practices

- Because Constraint Rules Engine is in beta, validate the features with your product model in a sandbox before enabling in production.
- After testing, migrate existing dynamic rules to CML and then enable Constraint Rules Engine for production use.

What to expect after enabling Constraint Rules Engine with dynamic rules

- If Advanced Configurator is set as the default engine, all new quotes automatically use a Transaction Processing Type (TPT) with Advanced Configurator as the default rule engine. These quotes will use the constraint engine for rule processing.
- If TPT with Standard Configurator is created and Standard Configurator is set as the default engine, both existing quotes and new quotes use Business Rules Engine for rule processing.