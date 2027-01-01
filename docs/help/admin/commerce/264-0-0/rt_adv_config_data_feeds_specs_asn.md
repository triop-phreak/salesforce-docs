---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9ae50393b03ff1b23c10fbac3fdfa4d2089fb1beab9ba3938a71d44599b9490
title: ASN (Advanced Shipping Notice) Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_specs_asn.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_asn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95ea22130e296186c9013b88671889d68d1c968c32c036c72777a91f8dfda805
description: The Advanced Shipping Notice (ASN) feed provides specifications for inbound shipping notices in Point of Sale. Warehouse shipping information is sent to receiving clerks before merchandise arrives at the store. Receiving clerks use ASN to verify delivered merchandise by scanning barcodes, labels, pallets, cartons, or UPC tags. Once received, the merchandise is added to the on-hand item list.
products:
  - Commerce
release: "264"
---
# ASN (Advanced Shipping Notice) Feed

The Advanced Shipping Notice (ASN) feed provides specifications for inbound shipping notices in Point of Sale. Warehouse shipping information is sent to receiving clerks before merchandise arrives at the store. Receiving clerks use ASN to verify delivered merchandise by scanning barcodes, labels, pallets, cartons, or UPC tags. Once received, the merchandise is added to the on-hand item list.

## Format

The feed formats are CSV (comma-separated), TSV (tab-separated), and ASN EDI 856 (EDI Advance Ship Notice).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip Each ASN contains information about all the pallets it has. Each pallet contains cartons and each carton contains products.

Important:

- All feed files should be saved in a UTF-8 (not to be confused with UTF-8 with BOM) format else you receive an error during upload.
- `orderId`, `palletId`, and `cartonId` (via feed or API) must be unique. When the app sends the ID to the scan endpoint and receives a response, it cannot distinguish between an order, pallet, or carton within the same ASN. As a result, it defaults to the top-level order, even if the scanned item was a carton or pallet, which may lead to downstream issues.

## Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184961e74">CMS Field Display Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184961e77">Mandatory</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184961e80">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184961e83">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184961e86">MAX CHARACTER LIMIT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184961e90">Sample Data</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">cartonId</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">
              <p>The carton ID (barcode of the carton). A pallet can have multiple unique cartonId. </p>
              <p style="margin-bottom:0;">Important: Must be a unique from palletId and orderId. </p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">1</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">createdOn</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The timestamp of when a shipment was created. This needs to be in the format of
              yyyyMMddHHmm.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">TIMESTAMP</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">202010210900</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">orderId</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">
              <p>The order ID (barcode of the order which generated this ASN).</p>
              <p style="margin-bottom:0;">Important: Must be a unique from palletId and cartonId. </p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">1</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">palletId</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">
              <p>The pallet ID (barcode of the pallet). ASN feed can have either an empty palletId or have
                multiple unique palletIds. </p>
              <p style="margin-bottom:0;">Important: Must be a unique from orderId and cartonId. </p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">1</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">productId</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The product ID. A carton can have multiple products with the same ID.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">prod123</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">quantity</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The product quantity. This needs to be an integer value rather than a decimal.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">INT</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">5</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipFromLocationId</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ID of the ship from location (store ID of store/warehouse added in Retail
              Cloud.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">1</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipmentId</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ID of the shipment (also known as the ASN ID).</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">1</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shippedOn</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The timestamp of when a shipment has been shipped in the format of
              yyyyMMddHHmm.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">TIMESTAMP</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">202010211100</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipToLocationId</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ID of the ship to location (store ID of store/warehouse added in Retail
              Cloud).</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">2</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">carrier</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The shipment carrier, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">UPS</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">externalDocNumber</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The document number in the external system.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 "> </td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">64</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 "> </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">externalLineNumber</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The document line number in the external system.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 "> </td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">64</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 "> </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">poNumber</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The shipment PO number, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">1-1-2-1-1-1-1</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">serialNumbers</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">Serial number of product</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 "> </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipFromAddress1</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship from address line 1, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">123 Main St</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipFromAddress2</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship from address line 2, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">Ste 210</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipFromCity</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship from city, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">64</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">Los Altos</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipFromCountry</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship from country, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">2</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">US</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipFromName</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship from name, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">Store1</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipFromPostalCode</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship from postal/zip code, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">24</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">94301</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipFromState</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship from state, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">64</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">CA</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipToAddress1</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship to address line 1, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">123 Main St</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipToAddress2</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship to address line 2, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">Ste 210</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipToCity</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship to city, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">64</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">Los Altos</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipToCountry</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship to country, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">2</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">US</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipToName</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship to name, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">128</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">Store1</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipToPostalCode</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship to postal/zip code, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">Number</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">24</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">94301</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">shipToState</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The ship to state, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">64</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">CA</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e74 ">trackingNumber</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e77 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e80 ">The shipment tracking number, if available.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e83 ">String</td>

            <td data-label="MAX CHARACTER LIMIT" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e86 ">64</td>

            <td data-label="Sample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d184961e90 ">1Z123</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

- For columns that do not conform to the following feed spec names/values, we are able to apply field mappings and optionally field transformations so that product data gets indexed correctly.
- In the initial file upload, the required Target Fields (denoted by an asterisk) must be mapped so they can be available as columns. However, they don’t need to have values and just need to line up with the schema.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Example feeds: [ASNTestFeed.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ASNTestFeed.csv)