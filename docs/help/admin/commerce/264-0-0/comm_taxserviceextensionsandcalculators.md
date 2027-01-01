---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edb6e5b93605afb602572b9574ca895fca56ea2274839e3718cefb447d5c5b35
title: Tax Service Extensions and Calculator Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_taxserviceextensionsandcalculators.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_taxserviceextensionsandcalculators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d07036c7b4528655037532ee412a35d710395c0509dc30ee614615b70524ff8
description: Taxes in a B2B store often consider exempt certificates, VAT, regional jurisdictions, and real time rate changes. To handle this complex tax calculation and ensure compliance and accuracy, you can use a provider-extension model.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Tax Service Extensions and Calculator Services

Taxes in a B2B store often consider exempt certificates, VAT, regional jurisdictions, and real time rate changes. To handle this complex tax calculation and ensure compliance and accuracy, you can use a provider-extension model.

A tax calculator is the service that performs the math behind calculating taxes in your store. Salesforce provides a standard tax provider for basic needs, but you can also integrate with third-party tax calculators (such as Avalara or Vertex) to handle complex global tax compliance.

A tax service extension is an Apex code that connects your B2B store to the tax calculator. It maps the data from the user's cart (such as shipping address and product SKUs) to the format the tax engine requires and brings the result back into the Salesforce Checkout flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note For subscription products, only the Stripe configuration and Tax Extensions with Tax Type "Net" are supported. Tax calculator extensions aren't supported for subscription products.

- **[Add a Tax Calculation Service for Custom Checkout](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_tax.htm&release=264.0.0&type=5)**  
    A tax calculation service determines how much your customers pay in taxes based on their location. You can set up the Salesforce Tax Solution or use a third-party tax calculation service for your B2B store.
- **[Assign a Tax Policy with the Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_assign_tax_policy.htm&release=264.0.0&type=5)**  
    When you set up the manual Salesforce tax solution, assign a tax policy to your B2B store.