---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b84e6312a163299a3678f9416184aabccb6e3e1a1c73d2209bffa248427817da
title: Configure Simple Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_configure_simple_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_configure_simple_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a74019a0f6627f5aa5f1d50c17cd56f9689472c650dc47743160df8b586d13d3
description: Configure a simple product to update its quantity and default attribute values.
products:
  - Revenue Cloud
release: "264"
---
# Configure Simple Products

Configure a simple product to update its quantity and default attribute values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116836e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116836e78 ">To configure a product:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116836e78 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Quotes** or **Orders**.
2. From the list view, open the record that contains the line item that you want to configure.
    
    If necessary, edit the record to change the transaction type. The selected type determines [which rules engine runs product configuration rules](https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&release=264.0.0&type=5 "Create Transaction Processing Type records to define the rules engine that you want to use to process configuration rules. Then, specify the default transaction processing type on the Revenue Settings page."). The Transaction Type field is available only if [Transaction processing for quotes and orders is turned on](https://help.salesforce.com/s/articleView?id=ind.qocal_configure_transaction_processing.htm&release=264.0.0&type=5 "Define how Revenue Cloud processes transactions by selecting a default Transaction Processing Type (TPT).").
3. To view the line item that you want to configure, perform one of these actions based on your selection.
    - On the quote record details page, go to the Quote Line Items tab.
    - On the order record details page, go to the Lines tab.
4. From the quick action menu of the line item that you want to configure, select **Configure**.
    
    ![Launch the Product Configurator for a simple product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_configure_simple_product.png)
    
    The Product Configurator appears.
    
    ![The Product Configurator page, showing a simple product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_simple_product.png)
5. To reduce screen clutter and see key information at a glance, turn on Compact Mode.
6. Configure the product by using one of these methods.
    - To reuse a saved configuration, click ![Actions for reusable configurations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_dropdown_icon.png), and then select **Load Configuration**. From the list of saved configurations, select the configuration that you want to load. See [Save and Reuse Configurations](https://help.salesforce.com/s/articleView?id=ind.product_configurator_considerations_to_save_and_reuse_configurations.htm&release=264.0.0&type=5 "After you configure simple and bundled products, you can save the configurations and reuse them. You can also edit and delete saved configurations.").
        
        ![Load a saved configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_load_configuration_simple_product.png)
    - Specify the configuration manually.
7. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Configure the Laptop product to mention its display and screen size, and the required quantity of laptops.