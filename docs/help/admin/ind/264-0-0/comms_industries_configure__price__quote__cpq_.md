---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a52f29545c012585817b810d5aca7439d85fdfaf97fe19f08fa0bff9aee3d924
title: Industries Configure, Price, Quote (CPQ)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_industries_configure__price__quote__cpq_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_industries_configure__price__quote__cpq_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f16ab78be136c4f1ce4df762037f31a02563cd3c8cfd3fed6de6f357471954ef
description: Industries CPQ simplifies complex sales processes by ensuring accurate quotes and efficient order capture. It's available in both Angular and Lightning Web Components (LWC) versions, with the enahnced LWC CPQ offering enhanced performance and usability.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Industries Configure, Price, Quote (CPQ)

Industries CPQ simplifies complex sales processes by ensuring accurate quotes and efficient order capture. It's available in both Angular and Lightning Web Components (LWC) versions, with the enahnced LWC CPQ offering enhanced performance and usability.

Industries CPQ is now available in two versions:

- Angular CPQ or Hybrid CPQ: Angular CPQ, also known as Hybrid CPQ, is an Industries CPQ solution developed using Angular JavaScript (AngularJS) framework. It leverages the Industries CPQ cart functionality for creating and submitting orders for a company's products and services.
- Industries CPQ in LWC: Industries CPQ in LWC is available in two versions, LWC CPQ and New LWC CPQ. To choose the best software, consider the level of customization needed, the similarities between different versions, and the size of your product bundles.
    - LWC CPQ: This Industries CPQ interface is built using Flexcards and is available since Winter '22. This interface provides more customization options but has performance limitations, particularly with complex product bundles. For information on how to deploy Industries CPQ, see [Deploy Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq.htm&type=5&language=en_US).
    - Enhanced LWC CPQ: This Enhanced LWC CPQ interface offers improved usability and performance for Industries CPQ. It uses native components to boost performance. It's available since Spring '24, and is accessible within the standard Industries CPQ application. For a reliable user experience and enhanced performance in complex product bundles, we recommend you enable the Enhanced LWC CPQ.
        
        To enable the enhanced CPQ cart with LWC, see [Enable the Enhanced LWC CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_enhanced_cpq_cart_with_lightning_web_components_lwc.htm&language=en_US). To customize the Enhanced LWC CPQ, see [Customize the Enhanced LWC CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_apply_customizations.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note We recommend upgrading to the LWC Cart UI, as we aren’t investing in Angular Cart UI anymore. For more details to migrate, refer to [Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_industries_cpq_in_lwc_176340.htm&language=en_US).

## Industries CPQ Considerations

For new customers, we recommend that you use the Enhanced LWC CPQ, which is optimized for best performance. But if you've been using Industries CPQ, depending on your version, we have some recommendations for you. While you can always use a CPQ version of your choice, knowing about the competitive offerings in other versions can help you make a better choice.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d279833e75">If you're using … </th>
          <th class="slds-cell-wrap" scope="col" id="d279833e78">Consider ...</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="If you're using …" headers="d279833e75">Angular CPQ </td>
          <td class="slds-cell-wrap" data-label="Consider ..." headers="d279833e78">Migrating to Industries CPQ in LWC. Choose the better option from these two
            versions: <ul>
              <li>LWC CPQ: Highly customizable. Uses Flexcard-based components.</li>

              <li>Enhanced LWC CPQ: Optimized for performance. Uses native components.</li>

            </ul>
            <p>To compare key features of Industries CPQ versions, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comparing_key_features_of_industries_cpq_versions.htm&amp;language=en_US" target="_blank">Industries CPQ Feature Comparison
                Matrix</a>.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="If you're using …" headers="d279833e75">Industries CPQ in LWC </td>
          <td class="slds-cell-wrap" data-label="Consider ..." headers="d279833e78">Continuing to use Industries CPQ in LWC. Upgrade to Enhanced LWC CPQ if you want
            more features, better customizations, or improved performance. <p>To compare key
              features of Industries CPQ versions, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comparing_key_features_of_industries_cpq_versions.htm&amp;language=en_US" target="_blank">Industries CPQ Feature Comparison
                Matrix</a>.</p>
          </td>
        </tr>
      </tbody></table>

- **[Industries CPQ Key Features](https://help.salesforce.com/s/articleView?id=ind.comms_industries_cpq_key_features.htm&release=264.0.0&type=5)**  
    Industries CPQ boosts Salesforce’s Opportunity, Order, and Quote processing with specialized features that guarantee accuracy and efficiency. By streamlining workflows and automating complex tasks, it significantly enhances the productivity of sales teams.
- **[Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_industries_cpq_in_lwc_176340.htm&release=264.0.0&type=5)**  
    For Winter '22 and later, Industries CPQ is available in a Lightning Web Components (LWC) interface. Open the Industries CPQ app from the Salesforce app launcher. The Cart for Industries CPQ has a new LWC layout. You can select Add Products to open the Cart in LWC from an order or quote from the Industries CPQ app or from another app, such as Sales. You can also open the Cart from the Assets tab for an account.
- **[Industries CPQ and Versioning](https://help.salesforce.com/s/articleView?id=ind.comms_industries_cpq_and_versioning.htm&release=264.0.0&type=5)**  
    When versioning is enabled, Industries CPQ supports versioned products and shows the valid version. It builds product structures based on products' lifecycle status, their versioning dates, and the reference dates for orders, opportunities, and quotes.
- **[Industries CPQ for Energy & Utilities Cloud](https://help.salesforce.com/s/articleView?id=ind.comms_industries_cpq_for_energy_utilities_cloud.htm&release=264.0.0&type=5)**  
    Industries CPQ provides many benefits for energy and utility companies, mostly regarding pricing. Whether you are a retail energy company or a regulated utility, and whether your customer is a homeowner or a business with many office locations, CPQ lets you give the customer a calculated estimate up front, before they sign up. In a regulated market, this depends partly on their geographic locations.
- **[Enable the Enhanced CPQ Cart with Lightning Web Components (LWC)](https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_enhanced_cpq_cart_with_lightning_web_components_lwc.htm&release=264.0.0&type=5)**  
    The enhanced Lightning Web Components (LWC) interface offers improved usability and performance for Industries Configure, Price, and Quote (CPQ). The current Industries CPQ interface built with Flexcards has limitations, especially with complex product bundles. To ensure a reliable user experience and address these performance issues for complex product bundles, enable the enhanced CPQ Cart with LWC.
- **[Flow Management in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_flow_management_in_industries_cpq.htm&release=264.0.0&type=5)**  
    Flows define sequential processing of rules, logic, and custom processing that can be initiated by an interface implementation, specify calls to Apex, and can access any service.
- **[Order Capture in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_vlocity_order_capture.htm&release=264.0.0&type=5)**  
    Salesforce Industries CPQ order-capture capabilities enable you to manage the order capture flow using Industries Cart and an asset-based ordering system.
- **[Pricing Definition in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_definition.htm&release=264.0.0&type=5)**  
    Industries Communications, Media and Energy enables you to price products and promotions according to your business requirements. You have the flexibility to adjust prices, use loyalty points, or change prices over time.
- **[Enterprise Product Catalog (EPC)](https://help.salesforce.com/s/articleView?id=ind.comms_enterprise_product_catalog__epc_.htm&release=264.0.0&type=5)**  
    Salesforce' s Enterprise Product Catalog (EPC) enables you to introduce and effectively manage a portfolio of products that are relevant to customers, released at the most opportune time, and at a low cost. EPC helps you manage the end-to-end processes and product data relevant to the product development, product launch, and in-life product management activities of your organization.
- **[Discounts in Industries CPQ and EPC](https://help.salesforce.com/s/articleView?id=ind.comms_t_discounts_in_industries_cpq_and_epc_203126.htm&release=264.0.0&type=5)**  
    A discount is defined as a reduction in price on a product, a catalog (collection of products), or the contents of the Cart. The discount is negotiated, approved, activated, and applied towards the current or future purchase of products or services. You can create and apply discounts to an account or define and apply discounts as part of a contract. You can also apply discounts in the Cart.
- **[Context Rules and Advanced Rules Frameworks](https://help.salesforce.com/s/articleView?id=ind.comms_context_rules_and_advanced_rules_frameworks.htm&release=264.0.0&type=5)**  
    Industries CPQ has two rules frameworks that work in tandem: context rules and advanced rules.
- **[Change of Plans in Industries CPQ and Product Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_change_of_plans_in_industries_cpq_and_product_catalog.htm&release=264.0.0&type=5)**  
    Customers of service providers can be enabled to change or migrate their services and plans after the initial purchase.
- **[Multi-Site Quote and Order Capture for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_multi_site_quote_and_order_capture.htm&release=264.0.0&type=5)**  
    Communications & Media Energy & Utilities businesses can have thousands of locations, service accounts, or subscribers for which to create quotes or orders. Salesforce provides a solution to group individual locations, service accounts, or subscribers and to apply the same product configuration to each group member.
- **[Order Management Integration in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_order_management_integration_in_industries_cpq.htm&release=264.0.0&type=5)**  
    You can configure how Industries CPQ interacts with external order management systems.
- **[Dynamic Revenue Orchestrator Integration in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.dynamic_revenue_orchestrator_integration_in_industries_cpq.htm&release=264.0.0&type=5)**  
    Salesforce is boosting Dynamic Revenue Orchestrator (DRO) with powerful new tools and interfaces. Key enhancements include a new Decomposition Workspace, a dedicated Fallout Library, and a streamlined Fulfillment Workspace.
- **[Industries CPQ Cart Based APIs and Digital Commerce APIs](https://help.salesforce.com/s/articleView?id=ind.comms_cart_based_apis_for_ind_cpq.htm&release=264.0.0&type=5)**  
    Industries CPQ's Cart-Based APIs enable client application users to shop for and order products and services. The Cart-Based APIs and their remote methods provide a layer of abstraction between client application development and the configuration of the underlying CPQ logic.
- **[MultiServiceAppHandler](https://help.salesforce.com/s/articleView?id=ind.comms_t_multiserviceapphandler_214137.htm&release=264.0.0&type=5)**  
    MultiServiceAppHandler is a wrapper for CpqAppHandler that automatically handles scaling for processing thousands of sites and orders. Use this class and its methods when processing multiple items for multiple sites.
- **[Vlocity Cards for CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_vlocity_cards_for_cpq.htm&release=264.0.0&type=5)**  
    Industries Cart is Industries Communications' shopping-cart UI, developed using the Vlocity Cards Framework.
- **[Managing Quote and Order Templates in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_managing_quote_and_order_templates.htm&release=264.0.0&type=5)**  
    Sales Config Templates are reusable, pre-configured Quote or Order models designed to standardize complex product bundles and accelerate the quoting process. By capturing complete configurations—including line items and pricing—they eliminate repetitive manual work while ensuring quality through built-in approval governance and automation.
- **[Manage Deep Cloning in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_manage_deep_cloning_in_industries_cpq.htm&release=264.0.0&type=5)**  
    Industries CPQ provides a flexible API for cloning records that can invoke via the Developer Console, remote actions, or Agentforce flows. While it shares the core engine with ESM, it is designed to be customizable for various Industries CPQ data structures.