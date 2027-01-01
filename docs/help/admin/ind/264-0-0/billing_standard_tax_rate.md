---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9031b21192835d57afd4adf58cf2c70164d29d1ab34268a2cfbca1f15a49b92e
title: Revenue Standard Tax Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_standard_tax_rate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_standard_tax_rate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b2ab3fb54603a2e571f176d837e7b73ce24d2232b38c0839d67cd54a3c6d6bd
description: Organizations often face challenges when managing taxes. Common issues include dependency on external tax vendors for simple scenarios, extra licensing and per-transaction costs, performance overhead from external API calls, and regulatory or data residency constraints. These challenges make tax management more complex and costly than necessary. The revenue standard tax engine addresses these issues by enabling internal tax calculation and storage for predictable tax structures. By handling simple tax scenarios internally, organizations can streamline their Revenue Cloud processes.
products:
  - Revenue Cloud
release: "264"
---
# Revenue Standard Tax Engine

Organizations often face challenges when managing taxes. Common issues include dependency on external tax vendors for simple scenarios, extra licensing and per-transaction costs, performance overhead from external API calls, and regulatory or data residency constraints. These challenges make tax management more complex and costly than necessary. The revenue standard tax engine addresses these issues by enabling internal tax calculation and storage for predictable tax structures. By handling simple tax scenarios internally, organizations can streamline their Revenue Cloud processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

You can use multiple tax engines at the same time. Configure some legal entities to use the revenue standard tax engine for simple tax rates, while others use external tax providers for complex jurisdictions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Revenue standard tax engine is designed for simple calculations and may not be suitable for tax compliance needs. It calculates taxes at a line level and might include rounding at line level.

- **[Configure Tax Rates](https://help.salesforce.com/s/articleView?id=ind.billing_tax_rate_configure.htm&release=264.0.0&type=5)**  
    Use the Revenue Standard Tax Engine to calculate taxes natively in Revenue Cloud. Define tax rates and use the built-in decision table to determine applicable taxes for products.
- **[Understand How Revenue Cloud Determines and Applies Tax Rates](https://help.salesforce.com/s/articleView?id=ind.billing_standard_tax_rate_application.htm&release=264.0.0&type=5)**  
    When you use the Revenue Standard Tax Engine, Revenue Cloud calculates taxes for transactions by matching the transaction record field values to the configured tax rates. These values include the shipping address, product code, legal entity, and currency ISO code. You can also match custom tax rate fields. Revenue Cloud uses the Revenue Standard Tax Entries decision table, or a cloned decision table that you associate with the tax engine, to perform this matching.
- **[Revenue Standard Tax Engine Example](https://help.salesforce.com/s/articleView?id=ind.billing_standard_tax_rate_example.htm&release=264.0.0&type=5)**  
    Explore an example that shows how the Standard Tax Engine applies multiple tax rates to an invoice based on location, currency, and product criteria.
- **[Extend Your Revenue Standard Tax Engine](https://help.salesforce.com/s/articleView?id=ind.billing_extend_revenue_standard_tax_engine.htm&release=264.0.0&type=5)**  
    Apply tax rates based on custom attributes, such as product category, customer attributes, or exemption criteria, without writing Apex code. Use a custom metadata type to map billing transaction fields to a cloned Revenue Standard Tax Entries decision table, and persist matched values on invoice and credit memo tax lines.
- **[Create a Tax Engine](https://help.salesforce.com/s/articleView?id=ind.billing_tax_engine_create.htm&release=264.0.0&type=5)**  
    Create a tax engine record that Billing uses to calculate tax. Set the type to Revenue Standard Tax Engine. When you extend the Revenue Standard Tax Engine, associate a custom metadata type and a decision table.