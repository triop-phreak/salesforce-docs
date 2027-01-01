---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 461fc4217ee5b4d4228a1b636515e84699f5c0405ef310ad43d02fd52f56ff27
title: Enable the Enhanced CPQ Cart with Lightning Web Components (LWC)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_the_enhanced_cpq_cart_with_lightning_web_components_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_enhanced_cpq_cart_with_lightning_web_components_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fef252803a7fc98636695d0a8a80335f7a5a9a54019fa9c17f724aa21885df6f
description: The enhanced Lightning Web Components (LWC) interface offers improved usability and performance for Industries Configure, Price, and Quote (CPQ). The current Industries CPQ interface built with Flexcards has limitations, especially with complex product bundles. To ensure a reliable user experience and address these performance issues for complex product bundles, enable the enhanced CPQ Cart with LWC.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable the Enhanced CPQ Cart with Lightning Web Components (LWC)

The enhanced Lightning Web Components (LWC) interface offers improved usability and performance for Industries Configure, Price, and Quote (CPQ). The current Industries CPQ interface built with Flexcards has limitations, especially with complex product bundles. To ensure a reliable user experience and address these performance issues for complex product bundles, enable the enhanced CPQ Cart with LWC.

Before you enable LWC CPQ cart, make sure you have deployed Industries CPQ in LWC. For more information, see [Deploy Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq.htm&language=en_US). This applies to both new and existing CME managed package users. New users must deploy Industries CPQ to start, while existing users need to refresh their entire carts and update accordingly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Enable **Activate Multiple Currencies** from your **Company Information**. This implementation prevents billing errors as the cart displays the order or price list currency rather than the user's local setting.

1. From the App Launcher, find and select **Industries CPQ**.
2. On an Order record page, from the Setup menu, click Edit Page to edit the record page layout. By default, the Flexcard-based interface is enabled for the record page. To switch to the enhanced CPQ interface, hide the Flexcards and show the LWC components on the record page layouts
3. Hide the Flexcards.
    1. Click the Flexcard section on the record page layout.
    2. In the section configurations, select the checkbox to hide the Flexcard.For example, click the **cpqCartSummaryContainer** Flexcard and select the **isHideSummaryContainerFlexCard** checkbox to hide the Flexcard.
    3. Repeat the steps to hide the cpqGlobalHeaderContainerWrapper, cpqMultisiteGroupSelectorContainerWrapper, cpqCartSummaryContainerWrapper, cpqProductConfigureTotalBarWrapper, and cpqGlobalHeaderOpportunityWrapper Flexcards. For more information of the Flexcards to hide for each record page layout, see [Considerations for Enabling the CPQ Cart with Lightning Web Components (LWC)](https://help.salesforce.com/s/articleView?id=ind.comms_considerations_for_enabling_the_cpq_cart_with_lightning_web_components_lwc.htm&type=5&language=en_US).
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)
        
        Important The Flexcard name is cpqGlobalHeaderWrapper for a managed package, and cpqGlobalHeaderContainerWrapper for Omnistudio.
4. Show the LWC Components on the record page layout.
    1. Click the LWC component section on the record page layout.
    2. In the section configuration, select the checkbox to show the component. For example, click the cpqCartTab component and select the **isShowCartTab** checkbox to show the component.
    3. Repeat the steps to show the cpqCartFooter, cpqCartHeader, and cpqCartMultiSiteGroup LWC components. For more information on the components to show for each record page layout, see [Considerations for Enabling the CPQ Cart with Lightning Web Components (LWC)](https://help.salesforce.com/s/articleView?id=ind.comms_considerations_for_enabling_the_cpq_cart_with_lightning_web_components_lwc.htm&type=5&language=en_US).
5. Repeat these steps for the Flexcards in the Header, Footer, Group Cart, and Cart sections on the Order record page layout.
6. Repeat the steps to enable the CPQ LWC components for the Opportunity and Quote record page layouts.

- **[Considerations for Enabling the CPQ Cart with Lightning Web Components (LWC)](https://help.salesforce.com/s/articleView?id=ind.comms_considerations_for_enabling_the_cpq_cart_with_lightning_web_components_lwc.htm&release=264.0.0&type=5)**  
    When you switch to the enhanced Lightning Web Components (LWC) interface for Industries Configure, Price, and Quote (CPQ), it is important to ensure a smooth setup. Make sure to address any potential issues that arise. Here are some guidelines to ensure complete setup, troubleshoot unexpected views, and handle custom CPQ implementations effectively.
- **[Apply Customizations](https://help.salesforce.com/s/articleView?id=ind.comms_apply_customizations.htm&release=264.0.0&type=5)**  
    Customize the Industries CPQ UI using the additionalCustomJson parameter in the cpqCartTab component. Follow these steps and sample code snippets to implement and manage customizations in Industries CPQ effectively.
- **[Configure the Order Overview Page](https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_order_overview_page.htm&release=264.0.0&type=5)**  
    Configure an order overview page in the Salesforce console app by using the Order object record. This read-only page provides a complete snapshot of order details, such as product information, pricing, and promotions.