---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96ddca1d0fde4a364617120ab64a82b484ed396178dcf53e04f9b415fe35f51d
title: Manage Tax Rates and Exemptions in POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_tax_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_tax_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64313101250a63a39d2264deeb1974dccd72ca25f3d8921078cdaace00a606c4
description: Store managers can show and override taxes as needed, ensuring compliance with recent tax changes and special promotions. Customers can efficiently manage tax rates and exemptions with manager approval for overrides, and customize tax visibility and breakdowns in the Retail Cloud POS app.
products:
  - Commerce
release: "264"
---
# Manage Tax Rates and Exemptions in POS App

Store managers can show and override taxes as needed, ensuring compliance with recent tax changes and special promotions. Customers can efficiently manage tax rates and exemptions with manager approval for overrides, and customize tax visibility and breakdowns in the Retail Cloud POS app.

- Modern POS App Build: 5.8.2 or above
- Platform Support: iPad and iPhone. Note, iPhone POS doesn't support store-level tax override.
- Offline Support: Yes
- Technical Prerequisites: Point of Sale Tax Service

If a store associate initiates a tax override, manager approval is required. The override remains in effect until the end of the business day.

The system also has options for showing tax details. You can show or hide tax rates, show tax indicators at the line item level, turn on or off item-level or store-level tax overrides, and show or hide detailed tax breakdowns.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important

As of 2025, support for the Native Tax Engine has been discontinued. Originally designed as a back-up tax solution and not a primary tax engine, the Native Tax Engine is no longer supported with technical updates or maintenance for any new or existing customers. To ensure uninterrupted business operations, all customers still using the Native Tax Engine must migrate to an alternative solution immediately.

- Pre-built Integrations: Point of Sale includes native connectors to seamlessly support [Avalara](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_avalara.htm&release=264.0.0&type=5 "Automate tax calculations and tax filing by using Avalara in Point of Sale.") , [OneSource (Sabrix)](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_onesource.htm&release=264.0.0&type=5 "Facilitate tax calculations during sale transactions with OneSource (Sabrox) tax engine. Ensure that the OneSource engine handles all necessary tax computations. The process operates as follows: a real-time request is sent to OneSource with the cart details, and the corresponding VAT information is retrieved. For transactions occurring in offline mode, the necessary data is stored to enable offline processing."), and [Vertex](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex.htm&release=264.0.0&type=5 "Integrate Point of Sale with the Vertex tax engine to facilitate tax calculations during sale transactions. Confirm that the Vertex engine handles all necessary tax computations.").
- Custom Solutions: For any other third-party tax provider, an [SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_spi.htm&language=en_US) is available to facilitate your integration.

1. To configure line item tax exemptions, go to **Modules** | **POS** | **Product Level Tax Exemption**.
2. To configure transaction-level tax overrides, go to **Store Management** | **Store Settings** | **Tax** , and turn on **Tax Override Rate set for current transaction only**.
3. To configure store level tax overrides, go to **Modules** | **POS** | **Tax Override**.
4. (Optional) If you have a layout for cart options, add a layout cell with a tax override deeplink configured. Go to **Deeplink Picker** | **Cart Options** | **Override Tax**.
5. To show tax indicator for products, go to **Modules** | **POS** | **Show Tax Indicator for Products**.
6. To hide tax rates, go to **Modules** | **Cart** | **Hide tax**.
7. To show a tax breakdown in the cart summary, go to **Modules** | **Cart** | **Show Multiple Tax Breakdown**.
8. Turn on POS Store settings to allow tax overrides. Go to **Stores** | **POS Store Settings** | **Allow Tax Override (isTaxOverrideAllowed)**.
    
    If the tax override needs to be approved by a manager, you need to set it in the associate’s approval policy. Add ‘Tax Modicfication’ under the approval policy so the manager’s approval is prompted. See [Store Associate Approval Policies](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_associate_approval_policies.htm&release=264.0.0&type=5 "Control which features and roles in Point of Sale CMS require approval.").