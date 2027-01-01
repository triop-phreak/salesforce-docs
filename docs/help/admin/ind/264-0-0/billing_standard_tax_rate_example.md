---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a23fe27e743ce91d9a0ec2c878563f0210e19409542d67435bbdf3be7e8fb4f
title: Revenue Standard Tax Engine Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_standard_tax_rate_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_standard_tax_rate_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fe2115808cb5484404b5da02abb1d2064180a0007ef03fc324482d9366685a9
description: Explore an example that shows how the Standard Tax Engine applies multiple tax rates to an invoice based on location, currency, and product criteria.
products:
  - Revenue Cloud
release: "264"
---
# Revenue Standard Tax Engine Example

Explore an example that shows how the Standard Tax Engine applies multiple tax rates to an invoice based on location, currency, and product criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

Cloud Kicks sells products across the United States and operates using USD as its currency. The company has configured these tax rates in Standard Tax for the Acme\_US legal entity.

![Tax Rates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_tax_rate_list.png)

Consider an invoice generated on 11/25/2025, with a single invoice line having a Professional Services product for a customer based out of San Francisco, California.

![Invoice Lines](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_tax_rate_invoice_lines.png)

When Acme Corp invoices a customer in San Francisco, California, using the Standard Tax Engine, Revenue Cloud matches the invoice line to the applicable tax rates by using the in-built decision table.

The matching logic considers the invoice line’s Legal Entity, Country ISO code, and State ISO code, Currency ISO Code, Product Code to filter the tax rate records which are applicable.

In our example the first four rows match and the resulting invoice line taxes generated.

![Invoice Line Tax](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_tax_rate_invoice_line_tax.png)