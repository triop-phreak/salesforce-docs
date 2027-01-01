---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f0b9c525e6e2e166da847ff9fcb3abf6df456b6781279f22e4a4f2592904bc9
title: Tax Calculation Solutions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_tax_configuration_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_tax_configuration_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42cf466763df5e31019016a69c618082e2d545ca30b90f4bdea59cc06a12212e
description: When you set up tax calculation, match each product’s tax needs to a partner or custom tax engine, the Revenue Standard Tax Engine, or imported tax lines. You can use more than one tax engine when products have different tax needs.
products:
  - Revenue Cloud
release: "264"
---
# Tax Calculation Solutions

When you set up tax calculation, match each product’s tax needs to a partner or custom tax engine, the Revenue Standard Tax Engine, or imported tax lines. You can use more than one tax engine when products have different tax needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

- Integrate a partner tax app, such as [Vertex](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3A00000EtEHwUAN) or [Avalara](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GuZjzUAF), or your own tax engine, with the Billing [TaxEngineAdapter Apex interface](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/billing_tax_engine_adapter_interface_for_standard_tax.htm).
- Calculate simple taxes in Billing with the [Revenue Standard Tax Engine](https://help.salesforce.com/s/articleView?id=ind.billing_standard_tax_rate.htm&release=264.0.0&type=5 "Organizations often face challenges when managing taxes. Common issues include dependency on external tax vendors for simple scenarios, extra licensing and per-transaction costs, performance overhead from external API calls, and regulatory or data residency constraints. These challenges make tax management more complex and costly than necessary. The revenue standard tax engine addresses these issues by enabling internal tax calculation and storage for predictable tax structures. By handling simple tax scenarios internally, organizations can streamline their Revenue Cloud processes."), without an external integration.
- [Import tax lines](https://help.salesforce.com/s/articleView?id=ind.billing_tax_lines_import.htm&release=264.0.0&type=5 "Bring in the tax amounts calculated by an external system for draft invoices.") that were calculated outside Salesforce.