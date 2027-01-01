---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8baaca6a30f6c97e6bedebb6ceb504899815d67b217c2d0aa62725245fae29f8
title: Make Products Available in Catalogs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_make_products_available.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_make_products_available.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09096bbf25113d1686177bb97230867f42a260e0e01dd1155ab9c298c7389f45
description: Control which products your field reps can see and add to a quoted order. Show products based on field reps' territory and account. Set up product availability after your product catalog and territories already exist, because product visibility depends on both.
products:
  - Life Sciences
release: "264"
---
# Make Products Available in Catalogs

Control which products your field reps can see and add to a quoted order. Show products based on field reps' territory and account. Set up product availability after your product catalog and territories already exist, because product visibility depends on both.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Before you start.

- Use the Product2 object to create product records for all your sellable products. See [Configure Products and Product Types](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_configure_products_product_types.htm&type=5&language=en_US).
- Add the sellable products to a catalog. See [Organize Your Products with Catalogs and Categories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_catalogs.htm&type=5&language=en_US).
- Add price book entries and define list prices in the price book associated with quotes, for all your sellable products. You can use either standard or custom price books. See [Manage Price Books](https://help.salesforce.com/s/articleView?id=sales.pricebooks_landing_page.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note You can create a custom price book entry for a currency or a product selling model only if a standard price book exist for the currency or the product selling model.
- Create assortments and add products to assortments. See [Add Products to a Product Assortment](https://help.salesforce.com/s/articleView?id=ind.cg_task_add_products_product_assortment.htm&type=5&language=en_US).
- Configure territories. See [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&language=en_US&type=5).
- Align your accounts with territories. See [Territory Management Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_management_batch_jobs.htm&type=5&language=en_US).
- Configure precise and targeted product-territory alignments by using territory exclusions to restrict field reps from selecting products that they aren't authorized to sell. See [Align Products with or Exclude Products from Territories](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_align_exclude_products.htm&type=5&language=en_US) and [Organize Products Aligned to a Territory by Priority](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_organize_products_priority.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46027e128">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46027e128 ">To make products available in catalogs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46027e128 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. To retrieve territory-specific product availability, create a Product Territory Availability record.
    1. From the App Launcher, find and select **Product Territory Availability**.
    2. Click **New**.
    3. Select a product, and then select a territory.
    4. Select the purpose as **Quote**.
    5. Set the status as **Queued**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note A background job automatically generates a Product Territory Detailed Availability record for each Product Territory Availability record set to Queued status. Products become visible in a product catalog only when their corresponding Product Territory Detailed Availability record exists.
    6. Select the alignment type. These are the available options.
        
        - Territory Inclusion: To include products in the selected territory.
        - Territory Exclusion: To exclude products from the selected territory.
        - Territory and Subordinates Inclusion: To add a product to a specific territory and all the child territories.
    7. Save your changes.
    8. Repeat steps b-g for all your products.
2. Configure the browse product catalog flow.
    
    1. Clone the Browse Product Catalog flow and activate the new version.
    2. If you have turned on multi-currency, in the new version of the Browse Product Catalog flow, set the value of the `quoteCurrencyIsoCode` variable to `{!GetQuoteRecord.CurrencyIsoCode}`.
    3. From Setup, use the Quick Find box to find and select **Product Discovery Settings**.
    4. For Select a Custom Flow for Browsing and Adding Products in Revenue Cloud, choose the version of the Browse Product Catalog flow that you've created.
    5. Save your changes.
    
    During quoted order creation, products are filtered based on their catalog. If a product has multiple price book entries (with and without a product selling model), multiple records of the product are shown.