---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99bb6bcc9a3c51f5996304a393f44dfa458bee6d2cc526cb85224eb2b6584eb5
title: Customize Buttons, Actions, or Fields in the Enterprise Sales Management UI (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_add_buttonsactionsor_fields_in_the_enterprise_sales_managementui_63691.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_add_buttonsactionsor_fields_in_the_enterprise_sales_managementui_63691.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 622dffcb87d164c4328b6e9b478bc341cc6bc0cf9b4c443224d8005adad5c053
description: Your Enterprise Sales Management implementation provides a number of buttons, actions, and fields to enable you to easily navigate the app or perform various actions. As you use and customize your implementation, you might want to use new buttons, actions, or fields, in addition to those that are provided by default.
products:
  - Communications
release: "264"
---
# Customize Buttons, Actions, or Fields in the Enterprise Sales Management UI (Managed Package)

Your Enterprise Sales Management implementation provides a number of buttons, actions, and fields to enable you to easily navigate the app or perform various actions. As you use and customize your implementation, you might want to use new buttons, actions, or fields, in addition to those that are provided by default.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

If you want to override the default functionality provided by the buttons, actions, or fields provided in the Enterprise Sales Management UI, you can do so by providing custom logic in the relevant LWCs. If you would rather retain the default functionality while adding new functionality, you can do so by updating the existing logic in custom components.

- **[Add a New Button in the Cart Summary Pane (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_new_button_in_the_cart_summary_pane_63697.htm&release=264.0.0&type=5)**  
    In Enterprise Sales Management, you can display additional buttons in the cart summary pane. By default, the cart summary pane has buttons labeled **Add Products** and **Create Order**. Let's say you want to add a button labeled **Go To Quote**. Here's how you can add this button in the cart summary pane.
- **[Add a New Action in the Actions List in the Cart Summary Pane (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_new_action_in_the_actions_list_in_the_cart_summary_pane_63909.htm&release=264.0.0&type=5)**  
    In Enterprise Sales Management, you can display additional buttons in the cart summary pane, if required. By default, the cart summary pane displays a list of actions that you can perform, such as **Create Order** and **Create Proposal**. Let's say you want to add an action labeled **Apply Adjustment**. Here's how you can add this action in the actions list in the cart summary pane.
- **[Add Slots in Quote Header (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_add_a_new_slot_in_quote_header.htm&release=264.0.0&type=5)**  
    In Enterprise Sales Management, you can add slots in the quote header by extending the b2bCartSummary card. By default, the quote header has three slots that help you capture relevant information such as, cost, margin, and so on.
- **[Display an Additional Field in the Enterprise Sales Management Cart (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_display_an_additional_field_in_the_cart_64127.htm&release=264.0.0&type=5)**  
    When you're configuring products in the cart, you might want to view additional fields on the shopping cart page.
- **[Modify Layout Session Variables to Display Enterprise Sales Management UI Changes (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_layout_session_variables_64186.htm&release=264.0.0&type=5)**  
    Clone and modify the b2bSampleApp card to display changes you make to your Enterprise Sales Management UI.
- **[Configure Quick Navigation Button Visibility on Enterprise Quotes (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_esm_configure_quick_nav_button_visibility.htm&release=264.0.0&type=5)**  
    Control the visibility of the standard navigation buttons (Quote, Account, Opportunity) displayed in the header of the Enterprise Quote page.
- **[Customize the getCarts API Call Settings](https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_getcarts_api_call_settings.htm&release=264.0.0&type=5)**  
    You can preconfigure the price parameter and a validation flag in the getCarts API call settings within the attribute update flow, and thus bypass pricing and validations when necessary. This configuration gives you precise control to tailor the API's behavior to your workflow requirements.