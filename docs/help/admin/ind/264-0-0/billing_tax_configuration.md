---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7b6262878ad4dbb45bb28919beba9b6e0f6cc586a63b4658e0b983c706cf233
title: Tax Calculation for Invoices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_tax_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_tax_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d768d249ef9de694f39a569983d95e93a4b97f0eef2d1622e869a495bc4fe237
description: Configure how taxes are calculated on the billing amounts of your taxable products or services, or import tax amounts calculated by an external system.
products:
  - Revenue Cloud
release: "264"
---
# Tax Calculation for Invoices

Configure how taxes are calculated on the billing amounts of your taxable products or services, or import tax amounts calculated by an external system.

This flowchart shows how users with the Billing Admin and Tax Admin permission sets can configure tax calculation for invoices in Revenue Cloud.

![Business process for tax configuration and tax calculation in Billing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_tax_process_flow.png)

- **[Set Up](https://help.salesforce.com/s/articleView?id=ind.billing_tax_setup_prerequisites.htm&release=264.0.0&type=5)**  
    Create tax policies and treatments before you configure a tax engine. You can also capture taxes at the invoice header.
- **[Tax Calculation Solutions](https://help.salesforce.com/s/articleView?id=ind.billing_tax_configuration_engine.htm&release=264.0.0&type=5)**  
    When you set up tax calculation, match each product’s tax needs to a partner or custom tax engine, the Revenue Standard Tax Engine, or imported tax lines. You can use more than one tax engine when products have different tax needs.
- **[Partner or Custom Tax Engine](https://help.salesforce.com/s/articleView?id=ind.billing_partner_or_custom_tax_engine.htm&release=264.0.0&type=5)**  
    When you need complex tax jurisdictions or already use a tax vendor, you connect a partner tax app or your own tax engine. The TaxEngineAdapter Apex interface retrieves information from the tax engine and evaluates the information to define tax details.
- **[Revenue Standard Tax Engine](https://help.salesforce.com/s/articleView?id=ind.billing_standard_tax_rate.htm&release=264.0.0&type=5)**  
    Organizations often face challenges when managing taxes. Common issues include dependency on external tax vendors for simple scenarios, extra licensing and per-transaction costs, performance overhead from external API calls, and regulatory or data residency constraints. These challenges make tax management more complex and costly than necessary. The revenue standard tax engine addresses these issues by enabling internal tax calculation and storage for predictable tax structures. By handling simple tax scenarios internally, organizations can streamline their Revenue Cloud processes.
- **[Import External Tax Lines into Billing](https://help.salesforce.com/s/articleView?id=ind.billing_tax_lines_import.htm&release=264.0.0&type=5)**  
    Bring in the tax amounts calculated by an external system for draft invoices.
- **[Additional Tax Information](https://help.salesforce.com/s/articleView?id=ind.billing_tax_additional_configuration.htm&release=264.0.0&type=5)**  
    After you choose a tax engine, Billing uses tax policies and treatments to decide how invoices are taxed. You can also capture a consolidated tax amount at the invoice header. Billing then calculates tax and stores tax totals on the invoice.