---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acf7a6b467ddd97a99e75a2263fb5260ec46f0f349e81701c0ebabc6547d184d
title: Feeds Deployment Best Practices & Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_manage_best_practice.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_best_practice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 749416f7305fb914cb4f572e063ced888464d192be6a018c557d3cd153ad57ca
description: Use Point of Sale to ingest data onto the POS Cloud platform with multiple options. Optimize data setup based on different customer scenarios. This ensures a smooth data flow, enabling retailers to gain valuable insights and make informed decisions. With efficient data ingestion, retailers can enhance their operations and improve the customer experience.
products:
  - Commerce
release: "264"
---
# Feeds Deployment Best Practices & Strategy

Use Point of Sale to ingest data onto the POS Cloud platform with multiple options. Optimize data setup based on different customer scenarios. This ensures a smooth data flow, enabling retailers to gain valuable insights and make informed decisions. With efficient data ingestion, retailers can enhance their operations and improve the customer experience.

Important: All feed files should be saved in a UTF-8 (not to be confused with UTF-8 with BOM) format else you receive an error during upload.

## Point of Sale Solutions

**Multi-Country - Local Language Content**

Use Case: The customer has stores in multiple countries and each region has its own localized content.

Reference: Converse

Region: All feeds need to be loaded in their respective regions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Use Case</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Frequency</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">RunTime (Approximate)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Full Product Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Full product catalog has to be loaded with localized content</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Once during onboarding. </p>
              <p style="margin-bottom:0;">Annual refresh can be done if needed </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">1 million rows / 60 mins</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Delta Product Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add/update existing product information</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once a day</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Full Store Inventory-Pricing Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Complete store inventory feed has to be loaded to get starting store inventory. </p>
              <p style="margin-bottom:0;">This file also provides store-level pricing</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Once during onboarding. </p>
              <p style="margin-bottom:0;">Annual refresh can be done if needed</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">3.5 million rows / 60 mins</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Delta Store Inventory-Pricing Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update store levelpricing/inventory</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Every 2 hours</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update all store details</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update tax tables for online/offline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Associate Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add new associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ASN Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add ASN data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
        </tbody>
      </table>

**Multi-Country - Same Language in All Regions**

Use Case: The customer has stores in multiple countries and uses English (or any other language) as a single language for all regions.

Reference: SuitSupply

Master Region:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Use Case</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Frequency</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">RunTime (Approximate)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Full Product Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Full product catalog has to be loaded with localized content</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Once during onboarding. </p>
              <p style="margin-bottom:0;">Annual refresh can be done if needed </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">1 million rows / 60 mins</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Delta Product Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add/update existing product information</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Every 2 hours</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product Pricing Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to load product pricing for other regions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product Sizing Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to load product sizing for other regions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Full Store Inventory-Pricing Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Complete store inventory feed has to be loaded to get starting store inventory. </p>
              <p style="margin-bottom:0;">This file also provides store-level pricing</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Once during onboarding. </p>
              <p style="margin-bottom:0;">Annual refresh can be done if needed</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">3.5 million rows / 60 mins</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Delta Store Inventory-Pricing Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update store levelpricing/inventory</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Every 2 hours</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update all store details</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update tax tables for online/offline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Associate Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add new associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ASN Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add ASN data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
        </tbody>
      </table>

All Regions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Feed</td><td class="slds-cell-wrap" style="vertical-align:top;">Use Case</td><td class="slds-cell-wrap" style="vertical-align:top;">Frequency</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Store Feed</td><td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update all store details</td><td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Tax Feed</td><td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update tax tables for online/offline</td><td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Associate Feed</td><td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add new associate</td><td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">ASN Feed</td><td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add ASN data</td><td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td></tr></tbody></table>

**Multi-Locale - Within a Region**

Use Case: The customer has stores in a country that has multiple locales.

Reference: Bouclair

Region: All feeds need to be loaded in their respective regions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Use Case</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Frequency</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">RunTime (Approximate)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Full Product Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Full product catalog has to be loaded with localized content for each country
              as additional rows</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Once during onboarding. </p>
              <p style="margin-bottom:0;">Annual refresh can be done if needed </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">1 million rows / 60 mins</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Delta Product Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add/update existing product information</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Every 2 hours</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Full Store Inventory-Pricing Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Complete store inventory feed has to be loaded to get starting store inventory. </p>
              <p style="margin-bottom:0;">This file also provides store-level pricing</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Once during onboarding. </p>
              <p style="margin-bottom:0;">Annual refresh can be done if needed</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">3.5 million rows / 60 mins</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Delta Store Inventory-Pricing Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update store levelpricing/inventory</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Every 2 hours</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update all store details</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to update tax tables for online/offline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Associate Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add new associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ASN Feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This file can be loaded to add ASN data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Once every week</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
        </tbody>
      </table>

## Data Exports

These export jobs are supported by Point of Sale.

Master Region:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Feed</td><td class="slds-cell-wrap" style="vertical-align:top;">Use Case</td><td class="slds-cell-wrap" style="vertical-align:top;">Frequency</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Orders (Backup of API)</td><td class="slds-cell-wrap" style="vertical-align:top;">Export TLog of order in XML / JSON</td><td class="slds-cell-wrap" style="vertical-align:top;">Realtime / Once a day</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">EJ</td><td class="slds-cell-wrap" style="vertical-align:top;">Full export of all store events</td><td class="slds-cell-wrap" style="vertical-align:top;">Once a day</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Delta Store Inventory</td><td class="slds-cell-wrap" style="vertical-align:top;">Export of product with inventory movement for the current day</td><td class="slds-cell-wrap" style="vertical-align:top;">Once a day</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inventory Movement Events</td><td class="slds-cell-wrap" style="vertical-align:top;">Realtime export of inv events based on receiving, STS, RTV</td><td class="slds-cell-wrap" style="vertical-align:top;">Realtime</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Quiz</td><td class="slds-cell-wrap" style="vertical-align:top;">Associate survey responses</td><td class="slds-cell-wrap" style="vertical-align:top;">Once a day</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Digital Contracts</td><td class="slds-cell-wrap" style="vertical-align:top;">Homemakers use cases to push customer acknowledgments for financing contracts</td><td class="slds-cell-wrap" style="vertical-align:top;">Once a day</td></tr></tbody></table>

## FTP Providers

Point of Sale feeds can work with any service that provides an FTP connection. These are some of the FTP service providers who are currently deployed with POS: Exavault, FileZilla, Goanywhere MFT.

## References

See [Review Feed File Specifications](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs.htm&release=264.0.0&type=5 "Use data feeds to import and update critical product, inventory, pricing, and store data in Point of Sale. Data feeds include detailed specifications and examples, such as ASN, category, notification, and POS register feeds. Note that the POS register feed only updates existing registers and does not create new ones. You can also manage product bundles, inventory, promotions, store associates, and tax rates using data feeds. With data feeds, you can ensure your Point of Sale data is accurate and up-to-date, which leads to improved sales and customer satisfaction.") the specifications of each of the data feed.