---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0095cc3fa2d331cffe1b86e4c398584f6d9af4b2f0e0702e7c12047a34975488
title: Set Up Taxes in B2B Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_setuptaxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_setuptaxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5d6e908a01c5f7bb7ae5669bb875933980a11a2ec13d66595c9c8a8ec7bb7ba
description: Setting up tax calculations for your B2B store ensures compliance with regional tax requirements, exempt certificates, VAT, and real-time rate changes during checkout. Salesforce B2B Commerce provides flexible options to calculate taxes based on your business model and operational needs.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Taxes in B2B Commerce

Setting up tax calculations for your B2B store ensures compliance with regional tax requirements, exempt certificates, VAT, and real-time rate changes during checkout. Salesforce B2B Commerce provides flexible options to calculate taxes based on your business model and operational needs.

Depending on your store configuration and complexity, you can choose from three approaches to manage tax calculation in checkout:

- Salesforce Tax Solution (with Stripe): Automatically calculate tax rates at checkout using Stripe as your integrated third-party tax provider. This solution automatically assesses order taxes based on buyer and seller locations, product types, and reverse tax rules.
- Tax Service Extensions and Calculator Services: Connect your B2B store to custom or third-party tax calculation services (such as Avalara or Vertex) using Apex tax service extensions. Service extensions map cart details to external tax engines for advanced global compliance.
- Manual Salesforce Tax Solution: Calculate basic gross taxes (where tax is included in products prices) using built-in tax engines, tax policies, tax treatments, and custom tax rates mapped to geographic rules.

- **[Select Salesforce Tax Solution and Set Up a Tax Provider](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_salesforcetaxsoln.htm&release=264.0.0&type=5)**  
    Use the Salesforce tax solution to automatically calculate tax rates, by mapping a third-party tax calculation service, such as Stripe, to your B2B store checkout.
- **[Tax Service Extensions and Calculator Services](https://help.salesforce.com/s/articleView?id=commerce.comm_taxserviceextensionsandcalculators.htm&release=264.0.0&type=5)**  
    Taxes in a B2B store often consider exempt certificates, VAT, regional jurisdictions, and real time rate changes. To handle this complex tax calculation and ensure compliance and accuracy, you can use a provider-extension model.
- **[Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_salesforce_tax_solution.htm&release=264.0.0&type=5)**  
    You can set up taxes for your B2B store by using the manual Salesforce tax solution. The manual tax solution is available only with a custom checkout configuration. Configure tax rates and tax treatments and assign them to the store’s tax policy.