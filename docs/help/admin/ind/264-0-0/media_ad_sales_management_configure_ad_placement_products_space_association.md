---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11c57238fa319aae4d840b19ed20de86343dc9975ecc540dd26aeefe6645bcda
title: Match Ad Spaces with Eligible Ad Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_products_space_association.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_space_association.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f3e1075a54da32747cc592f0c7c1bdc96522a8e7c092a91e823f8ff5b1d9565
description: After you add your company’s complete ad product portfolio in Salesforce, match the ad products with the ad spaces where the ad products can be run on your media properties.
products:
  - Media
release: "264"
---
# Match Ad Spaces with Eligible Ad Products

After you add your company’s complete ad product portfolio in Salesforce, match the ad products with the ad spaces where the ad products can be run on your media properties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26081e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26081e62 ">To associate ad products with ad spaces:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26081e62 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Ad Space Spec Products**.
2. Click **New**.
3. Name the record to represent the ad space and the ad product you're relating.
4. Select the ad product and the ad space specification you want to related.
5. If you want to offer a discount to advertisers for serving ad placements on the related ad space specification, enter the price adjustment type, price adjustment value, and rank.
    
    In an ad product is associated with multiple ad spaces, then the sequence in which the ad placement's discounts are calculated in a media plan for each ad space depends on the rank of the ad space spec product.
6. If you want the ad space to be automatically added to media plans when the related ad product is added, select **Default**.
7. Save your changes.