---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a4482164db0303d07fd5b9d3035d169a4e70db343f92937df2eb6dba8d4e1c9
title: Create a Procedure to Get List Prices for Product Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_a_pricing_procedure_for_product_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_a_pricing_procedure_for_product_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc30cb898853cb0295fc276c7af24cfb18c703168bc41b8f5980f103c1bf77d3
description: Use the Product Discovery Pricing Procedure template to create a pricing procedure that fits your company's needs. The Pricing Procedure is used to determine and populate pricing information for Product Discovery.
products:
  - Revenue Cloud
release: "264"
---
# Create a Procedure to Get List Prices for Product Discovery

Use the Product Discovery Pricing Procedure template to create a pricing procedure that fits your company's needs. The Pricing Procedure is used to determine and populate pricing information for Product Discovery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82624e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82624e62 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82624e62 ">Salesforce Pricing: Design time user</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82624e62 ">To use pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82624e62 ">Salesforce Pricing: Run time user</td>

          </tr>
        </tbody>
      </table>

For the pricing procedure created by using the template, the ProductDiscoveryContext context definition is set as the context definition by default. If necessary, replace it with your extended ProductDiscoveryContext context definition.

Before you create a pricing procedure for Product discovery, ensure that:

- Salesforce Pricing is enabled in your org. See [Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&type=5&language=en_US).
- You have access to the Price Book Entries V2 decision table.

1. From the App Launcher, find and select **Expression Set Templates**.
2. Click **Product Discovery Pricing Procedure**.
3. Click **Save As**.
4. To use a custom context definition or change the name of the pricing procedure, complete these steps.
    1. From the App Launcher, find and select **Pricing Procedures**.
    2. Open your pricing procedure.
    3. Click **Edit**.
    4. Change the name of the procedure.
    5. Select the context definition.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note The qualification procedure and pricing procedure for product discovery must use the context definition selected on the Product Discovery Settings page.
    6. Save your changes.
    7. To open your pricing procedure in Expression Set Builder, on the Details tab, in the Pricing Procedure Versions section, click the name of the pricing procedure version.
5. Select the Pricing Setting element and then verify the mapping.
    
    ![The Price Setting component with the fields mapped.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_pricing_settings.png)
6. Select the List Price element and then verify the mapping.
    
    ![The Price Setting component with the fields mapped.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_list_price.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important If you enable multicurrency after you create a pricing procedure, add the Currency field, whose API name is CurrencyIsoCode, to the Price Book Entries V2 decision table. Then edit the List Price element in the pricing procedure and map the Currency field to the PricingCurrencyCode attribute of the context definition. Keep in mind that you must deactivate the context definition and pricing procedure before you can edit them.
7. Click ![Expression Set Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/expression_set_properties.jpg), and enter a rank.
8. Enter a start date and time that’s later than or the same as the effective from date and time of the context definition.
9. If necessary, edit the version name and description.
10. If necessary, configure your pricing procedure to add pricing elements. See [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US) and [Pricing Elements](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_element.htm&type=5&language=en_US).
11. For each element, click ![Element details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_element_details.png), and ensure that Include in Output is selected.
12. Save your changes.
13. Simulate and activate the pricing procedure. See [Simulate and Activate Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_simulate_activate_pricing_procedure.htm&type=5&language=en_US).

#### See Also

- [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=sf.pricing_configure_your_pricing_procedure.htm&type=5&language=en_US)