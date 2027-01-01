---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 124142bdb239040ddc533174358c1f3773588944114a59a8c9d3589cadf3a222
title: Get the Latest Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_get_latest_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_get_latest_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6ba0daedc57a4a78b3b1a761bf0ea3361fff4a10e5763ceb055a7ca9ae5cbf0
description: Use Instant Pricing to control the pricing calls made for each configuration change. When you change product selections, the prices shown in the summary component change immediately.
products:
  - Revenue Cloud
release: "264"
---
# Get the Latest Pricing

Use Instant Pricing to control the pricing calls made for each configuration change. When you change product selections, the prices shown in the summary component change immediately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128584e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128584e78 ">To turn on instant pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128584e78 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Product Configurator shows amounts in the [currency unit selected in your personal settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set_personal.htm&type=5&language=en_US) without converting the amounts.

1. From the App Launcher, find and select **Quotes** or **Orders**.
2. From the list view, open the record that contains the line item that you want to configure.
    
    If necessary, edit the record to change the transaction type. The selected type determines [which rules engine runs product configuration rules](https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&release=264.0.0&type=5 "Create Transaction Processing Type records to define the rules engine that you want to use to process configuration rules. Then, specify the default transaction processing type on the Revenue Settings page."). The Transaction Type field is available only if [Transaction processing for quotes and orders is turned on](https://help.salesforce.com/s/articleView?id=ind.qocal_configure_transaction_processing.htm&release=264.0.0&type=5 "Define how Revenue Cloud processes transactions by selecting a default Transaction Processing Type (TPT).").
3. To view the line item that you want to configure, perform one of these actions based on your selection.
    - On the quote record details page, go to the Quote Line Items tab.
    - On the order record details page, go to the Lines tab.
4. From the quick action menu of the line item that you want to get the latest price for, select **Configure**.
    
    ![Launch the Product Configurator for a simple product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_configure_simple_product.png)
5. Turn on Instant Pricing.
    
    ![The Product Configurator window, showing the Instant Pricing toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_instant_pricing_toggle.png)
    
    The summary component automatically shows the latest pricing for every change in the product configuration. If instant pricing is turned off, the summary component isn’t updated with the latest price for the selected products.
6. To get the latest price manually, click **Update Price**.
7. Click **Save and Exit**.