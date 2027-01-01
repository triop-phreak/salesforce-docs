---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55d6db9d94a230a39104ffade0528a0e260cea464c8363fc0d0c0e91ac002854
title: Turn On Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_setup_om_basics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_setup_om_basics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96d78c001276478aaa70e2cb4abef4951879de4a6e110893cd964307b342ac2f
description: Give your field users what they need to capture quoted orders, apply pricing and discounts, and route approvals, online or offline. Turning on Order Management for Life Sciences Cloud activates Revenue Cloud, Quotes, Salesforce Pricing, Price Waterfall, and other supporting features. Your field users' work syncs automatically when they reconnect.
products:
  - Life Sciences
release: "264"
---
# Turn On Order Management

Give your field users what they need to capture quoted orders, apply pricing and discounts, and route approvals, online or offline. Turning on Order Management for Life Sciences Cloud activates Revenue Cloud, Quotes, Salesforce Pricing, Price Waterfall, and other supporting features. Your field users' work syncs automatically when they reconnect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d259057e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259057e66 ">To turn on Order Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259057e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Salesforce Go**.
2. Select **Agentforce for Life Sciences**.
3. For Customer Engagement- Order Management, click **Setup**.
4. Turn on **Customer Engagement- Order Management**.
    
    Here are the settings that get turned on.
    
    Revenue Cloud
    
    Grants your users access to Order Management objects and features.
    
    Quotes
    
    Field reps create quotes without an opportunity.
    
    Document Builder
    
    Build the PDF template that your field reps use to generate, view, and email quote documents, including the electronic signature component. See [Set Up Document Builder for Quotes](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_document_builder_quotes.htm&language=en_US&type=5).
    
    Advanced Approvals
    
    Configures approval chains for quotes, so you can manage, track, and respond to requests through a centralized app. Advanced approval flows are available on the web only. See [Set Up Advanced Approvals](https://help.salesforce.com/s/articleView?id=ind.approvals_set_up_advanced_approvals.htm&type=5&language=en_US).
    
    Context Service
    
    Shares your account and product data with pricing engines and APIs through context definitions, such as SalesTransactionContext, so pricing calculations retrieve accurate information quickly. See [Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US).
    
    Salesforce Pricing
    
    Gives field reps real-time visibility into a quote's final price. See [Turn On Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_turn_on_salesforce_pricing.htm&type=5&language=en_US).
    
    Price Waterfall
    
    Field reps see a step-by-step breakdown of every pricing operation applied to a quote line item. See [Price Waterfall.](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_price_waterfall.htm&release=264.0.0&type=5 "Price Waterfall shows a step-by-step breakdown of every pricing operation applied to a quote line item—list price, discretionary discounts, automated discounts, and net price.")
    
    Transaction Pricing
    
    Optimizes quote processing. See [Additional Quote and Order Capture Setup](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&type=5&language=en_US).
    
    Quote Capture
    
    Field reps create and manage quotes. See [Create a Quoted Order from Web](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_quote.htm&release=264.0.0&type=5 "Field reps build quoted orders directly from the web by selecting an account, browsing a price book, and adding products from the catalog. Set quantities and discounts at the line level, or apply a header-level adjustment across the entire quote using a percentage or fixed amount. Generate a PDF to review, edit, or email before submitting the quote for approval, keeping the sales cycle moving without leaving the browser.") and [Create a Quoted Order from iPad](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_quote_ipad.htm&release=264.0.0&type=5 "From an iPad, create quoted orders from multiple pages. Field reps typically create quoted orders after they complete a store check.").
    
    Standard Price Book
    
    Provides consistent, reliable product pricing. See [Set Up a Standard Price Book](https://help.salesforce.com/s/articleView?id=commerce.comm_standard_pricebook.htm&type=5&language=en_US)
5. Activate the quote record page. See [Activate Lightning Record or Home Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5&language=en_US).