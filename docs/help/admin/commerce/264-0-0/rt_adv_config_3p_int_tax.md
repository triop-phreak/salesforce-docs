---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ec4d876f17152fafd0e0c2aa59811b23d6e2f7bff9c3c2ff2a19f814639ccda
title: Configure Tax Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_tax.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 512ecb7c1bef7328c76f59af85d42cb50d0eb8007b34e256e290f7c439e10470
description: Integrate Point of Sale with third-party tax solutions such as Vertex, OneSource (Sabrix), Native Tax Engine, and Avalara. Tax integrations help ensure accurate tax calculations and compliance within your retail operations. By connecting Point of Sale with a tax service, you can automate tax determination, calculation, and reporting. This automation reduces errors, saves time, and helps businesses stay compliant with changing tax regulations.
products:
  - Commerce
release: "264"
---
# Configure Tax Integrations

Integrate Point of Sale with third-party tax solutions such as Vertex, OneSource (Sabrix), Native Tax Engine, and Avalara. Tax integrations help ensure accurate tax calculations and compliance within your retail operations. By connecting Point of Sale with a tax service, you can automate tax determination, calculation, and reporting. This automation reduces errors, saves time, and helps businesses stay compliant with changing tax regulations.

- **[Integrate Tax Engines](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_overview.htm&release=264.0.0&type=5)**  
    To calculate taxes, apply exemptions, and support tax overrides during checkout, configure a tax engine in the Point of Sale CMS.
- **[Integrate Vertex](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex.htm&release=264.0.0&type=5)**  
    Integrate Point of Sale with the Vertex tax engine to facilitate tax calculations during sale transactions. Confirm that the Vertex engine handles all necessary tax computations.
- **[Integrate OneSource (Sabrix)](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_onesource.htm&release=264.0.0&type=5)**  
    Facilitate tax calculations during sale transactions with OneSource (Sabrox) tax engine. Ensure that the OneSource engine handles all necessary tax computations. The process operates as follows: a real-time request is sent to OneSource with the cart details, and the corresponding VAT information is retrieved. For transactions occurring in offline mode, the necessary data is stored to enable offline processing.
- **[Integrate Avalara for Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_avalara.htm&release=264.0.0&type=5)**  
    Automate tax calculations and tax filing by using Avalara in Point of Sale.
- **[Integrate the Native Tax Engine](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_native.htm&release=264.0.0&type=5)**  
    Onboard a merchant for integrating with Point of Sale's inbuilt tax engine - the native tax engine. By default, POS supports the native tax engine.
- **[Configure Tax and Fiscalization Service Monitoring for Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_configure_http_monitoring_tax_fiscal.htm&release=264.0.0&type=5)**  
    Identify integration issues that could impact checkout by monitoring tax and fiscalization services. When errors or high latency occur, the POS app sends monitoring events to your system.
- **[Manage Global Blue Tax-Free Forms in the POS app](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_global_blue.htm&release=264.0.0&type=5)**  
    Create and print tax-free forms for eligible customers at checkout by using Global Blue in the POS app.