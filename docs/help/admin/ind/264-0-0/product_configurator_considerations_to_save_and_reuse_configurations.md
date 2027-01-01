---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe1dea3d636eb34cc2cec2a244827ff320d0671992f668ac71959f06cd0a6cd3
title: Save and Reuse Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_considerations_to_save_and_reuse_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_considerations_to_save_and_reuse_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9915e0d851f5355cf92118fd255dec9e6b4e191c884b0a790d0064ba936c9597
description: After you configure simple and bundled products, you can save the configurations and reuse them. You can also edit and delete saved configurations.
products:
  - Revenue Cloud
release: "264"
---
# Save and Reuse Configurations

After you configure simple and bundled products, you can save the configurations and reuse them. You can also edit and delete saved configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193336e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193336e78 ">To save and reuse product configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193336e78 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

## Save a Configuration

Each user can save up to 80 configurations for each product reference record ID.

1. Configure a product.
    
    See [Configure Simple Products](https://help.salesforce.com/s/articleView?id=ind.product_configurator_configure_simple_products.htm&release=264.0.0&type=5 "Configure a simple product to update its quantity and default attribute values.") and [Configure Bundled Products](https://help.salesforce.com/s/articleView?id=ind.product_configurator_configure_bundled_products.htm&release=264.0.0&type=5 "Configure a bundled product to update the quantity of products, and view the default options within option groups and the default values of attributes. You can select attributes for the parent bundle and child products.").
2. Click ![Dropdown button reusable configurations menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_dropdown_icon.png), and then select **Save as New Configuration**.
3. Enter a name and description for the saved configuration.
4. Save your changes.

## Load a Saved Configuration

1. Open the Product Configurator.
2. To use a saved configuration, click ![Dropdown button reusable configurations menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_dropdown_icon.png), and then select **Load Configuration**.
3. Select the saved configuration that you want to use.
4. Click **Load Favorite**.

## Manage Saved Configurations

1. Open the Product Configurator.
2. Update the saved configurations as necessary.
    1. To update a saved configuration, load it, make changes, and click ![Dropdown button reusable configurations menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_favorite.png). You can also update the name and description.
    2. To update a saved configuration and save as a new configuration, click ![Dropdown button reusable configurations menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_dropdown_icon.png), and then select **Save as New Configuration**.
    3. To update or delete saved configurations, click ![Dropdown button reusable configurations menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_dropdown_icon.png), and then select **Manage Saved Configurations**.

## Overwrite a Saved Configuration

1. Open the Product Configurator.
2. To save the current configuration as an existing saved configuration, click ![Dropdown button reusable configurations menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_dropdown_icon.png), and then select **Overwrite Saved Configuration**.
3. Select the saved configuration that you want to overwrite.
4. Enter a description.
5. Click **Overwrite**.

![Reusable configurations dropdown menu on the Product Configurator window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_save_reuse_configurations.png)