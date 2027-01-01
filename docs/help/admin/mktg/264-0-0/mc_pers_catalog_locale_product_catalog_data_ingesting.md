---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24d1291aac2cf7fee5a8f46eaf0de972180b81acfbabf45bda7becc65e1fde02
title: Ingesting Locale-Specific Product and Catalog Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_catalog_locale_product_catalog_data_ingesting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_locale_product_catalog_data_ingesting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1a7eac4457b3964249bf6b50b9310e971c4012ae1d57ccc56a5c492c8fa6070
description: You can load localized versions of items into Personalization using several methods. Personalization supports loading localized iterations using the Product Localization ETL Data Feed and Catalog Localization ETL Data Feed. You can also capture the data using the Marketing Cloud Personalization Event API.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Ingesting Locale-Specific Product and Catalog Data

You can load localized versions of items into Personalization using several methods. Personalization supports loading localized iterations using the Product Localization ETL Data Feed and Catalog Localization ETL Data Feed. You can also capture the data using the Marketing Cloud Personalization Event API.

When loading the locale information through ETL, including the default locale, use the product locale and catalog object locale ETL.

When you view the details for an item in the Catalog list page, you see its default metadata. Each localized version for the item appears as a tab at the top of the page.

![Screen capture of an item detail page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_catalog_item_detail.png) <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22285e48">Catalog List Page Information</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22285e51">Localization Effect</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Catalog List Page Information" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d22285e48 ">Item Metadata</td>

          <td data-label="Localization Effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e51 ">If you enable metadata localization but Personalization hasn’t received localized
            versions of the item from the localization ETL or Event API, the default item metadata
            appears for events.</td>

        </tr>
        <tr class="">
          <td data-label="Localization Effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e51 ">
            <p>An ETL update for data loaded using the product ETL or catalog object ETL occurs
              only for default item metadata, not for localized versions. Conversely, an update for data
              loaded using the product locale ETL and catalog object Locale ETL occurs only for localized
              item metadata, not the default item metadata.</p>
            <p style="margin-bottom:0;">For localized recommendations, use the
              locale ETLs when updating an item’s localized metadata, including any updates to items
              matching the dataset default locale.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Localization Effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e51 ">
            <p>If you’re using Event API for updates, keep these considerations in mind.</p>
            <ul>
              <li>If you’re not using strict catalog security and the event locale value matches the
                dataset default value, Event API updates the metadata on the default item and localized
                iteration to ensure that they match.</li>
              <li>If a product includes a price, the update is applied only when a currency value is
                defined.</li>
              <li>If the event provides no associated locale, no updates are made to the catalog object
                based on the attributes in the event.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Catalog List Page Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e48 ">Product or Catalog Object Custom Attributes</td>

          <td data-label="Localization Effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e51 ">Custom attributes configured in the catalog object definition don’t support localized
            iterations. However, these attributes are still returned with localizable attributes in
            personalized responses to ensure that the data is available for use cases.</td>

        </tr>
        <tr class="">
          <td data-label="Catalog List Page Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e48 ">Localized Item Iterations</td>

          <td data-label="Localization Effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e51 ">When you enable metadata localization and you load localized iterations of an item into
            a Personalization dataset, the localized versions appear in tabs on the item detail page.
            Personalization can then return the localized data in personalized experiences that match the
            user’s locale. For example, a user with a locale of en_US would receive item information in
            English, whereas a person with a fr_FR locale would receive the item information in
            French.</td>

        </tr>
        <tr class="">
          <td data-label="Catalog List Page Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e48 ">Default Item Attribute Data</td>

          <td data-label="Localization Effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e51 ">Attribute data in item detail pages appears in the exact format ingested.
            Personalization doesn’t translate ingested data, except to convert currency based on the
            selected default dataset currency.</td>

        </tr>
        <tr class="">
          <td data-label="Catalog List Page Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e48 ">Related Catalog Objects</td>

          <td data-label="Localization Effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d22285e51 ">Catalog object relationships in item detail pages appear with the exact values
            specified for the labels. Personalization doesn’t translate ingested data. The related
            catalog objects appear in the exact format ingested.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Catalog Localization ETL Data Feed](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_catalog_localization_data_feed.htm&release=264.0.0&type=5 "Use the Catalog Localization ETL data feed to localize data for items in your catalog.")
- [Product Localization ETL Data Feed](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_product_localization_data_feed.htm&release=264.0.0&type=5 "Localize your catalog items based on language and country codes to display product information with the locale-specific data for each item. Used with the Product ETL data feed, the Product Localization ETL data feed enhances your catalog with a localized experience.")
- [_Developer Documentation_: Marketing Cloud Personalization Event API](https://developer.salesforce.com/docs/marketing/personalization/guide/event-api.html)