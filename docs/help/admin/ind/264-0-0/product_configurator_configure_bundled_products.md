---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c0fb74796f6293708e54ae764ca0223d6f7c8cddc51fa36353615c3ad491dc3
title: Configure Bundled Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_configure_bundled_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_configure_bundled_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b88c8580e8f4d0a1069be32e6ea97d9487dc395ebe1c342295b42bfb2400de3d
description: Configure a bundled product to update the quantity of products, and view the default options within option groups and the default values of attributes. You can select attributes for the parent bundle and child products.
products:
  - Revenue Cloud
release: "264"
---
# Configure Bundled Products

Configure a bundled product to update the quantity of products, and view the default options within option groups and the default values of attributes. You can select attributes for the parent bundle and child products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d220143e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d220143e78 ">To configure a product:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220143e78 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note When you create a configuration rule on a product bundle to apply on a product, such as adding the product to the bundle, the configuration rule fails if the product has default attribute values that prevent the user from configuring the product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you amend and cancel a child product, the line item quantity doesn’t update.

1. From the App Launcher, find and select **Quotes** or **Orders**.
2. From the list view, open the record that contains the line item that you want to configure.
    
    If necessary, edit the record to change the transaction type. The selected type determines [which rules engine runs product configuration rules](https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&release=264.0.0&type=5 "Create Transaction Processing Type records to define the rules engine that you want to use to process configuration rules. Then, specify the default transaction processing type on the Revenue Settings page."). The Transaction Type field is available only if [Transaction processing for quotes and orders is turned on](https://help.salesforce.com/s/articleView?id=ind.qocal_configure_transaction_processing.htm&release=264.0.0&type=5 "Define how Revenue Cloud processes transactions by selecting a default Transaction Processing Type (TPT).").
3. To view the line item that you want to configure, perform one of these actions based on your selection.
    - On the quote record details page, go to the Quote Line Items tab.
    - On the order record details page, go to the Lines tab.
4. From the quick action menu of the line item that you want to configure, select **Configure**.
    
    ![Launch the Product Configurator for a bundled product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_configure_bundled_product.png)
    
    The Product Configurator appears.
    
    ![The Product Configurator page, showing a bundled product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_bundled_product.png)
5. To reduce screen clutter and see key information at a glance, turn on Compact Mode.
6. Configure the product by using one of these methods.
    - To reuse a saved configuration, click ![Actions for reusable configurations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_dropdown_icon.png), and then select **Load Configuration**. From the list of saved configurations, select the configuration that you want to load. See [Save and Reuse Configurations](https://help.salesforce.com/s/articleView?id=ind.product_configurator_considerations_to_save_and_reuse_configurations.htm&release=264.0.0&type=5 "After you configure simple and bundled products, you can save the configurations and reuse them. You can also edit and delete saved configurations.").
        
        ![Load a saved configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_load_configuration_bundled_product.png)
    - Specify the configuration manually.
7. Add products dynamically to the configuration.
    1. From the product component group tab that you want to add products from, click **Add <Product Component Group Name>**.
        
        ![Adding products dynamically to the configuration on the Product Configurator page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_add_component_group.png)
    2. Select the products, specify the number of instances you want to add for each product, and then click **Add**.
        
        ![Adding products dynamically to the configuration on the Product Configurator page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_add_component_group_window.png)
        
        You can add the same product multiple times with a unique name attribute identifier.
8. If you've added a product dynamically and want to create multiple instances with the current configuration, use one of these options.
    
    - Click **Select <Product Component Group Name>**, select the products, specify the number of instances that you want to create for each, and then click **Add**.
    - Click **Clone** on the respective product option card, specify the number of instances you want to create, and then click **Clone**.
    
    For the Clone option to appear, your Salesforce admin must update the product configuration flow with the [Display Clone Option attribute of the Input type on the Product Configurator Option Groups flow component](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_flow_updates.htm&release=260&language=en_US).
    
    On cloning the product, its quantity isn’t cloned.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Product Configurator doesn't persist state. If you deselect a child product after configuration and then reselect it, the system creates a new quote or order line item with default values. It doesn't restore the previous configuration.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Configure a Laptop Pro bundle with Laptop as the parent product, and Mouse, Printer Bundle, and Warranty as the child products. Update the quantity of the bundle, and editable attributes of the parent and child products. For Laptop, if the available attribute groups include display, graphics, processor, storage, and memory, choose a display with the perfect size and resolution, pick a processor for your needs, select the graphics card, and find the storage and memory that match your requirements.