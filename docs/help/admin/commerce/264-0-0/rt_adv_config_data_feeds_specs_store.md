---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 367a4aa44984eab8da6b988852bd4f87981987b48130cdee60466f8a1e93cfb1
title: Store Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_specs_store.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fef75b0fd52f52ce89ce2d8f052ea5e51cabcf21a86c9e18d858b0e3d0cf4659
description: The Point of Sale store feed drives the functionality to find a nearby store for a user based either on the user’s location or a manually entered location by the user.
products:
  - Commerce
release: "264"
---
# Store Feed

The Point of Sale store feed drives the functionality to find a nearby store for a user based either on the user’s location or a manually entered location by the user.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Store feeds should follow the [Google product feed spec](https://support.google.com/merchants/answer/188494?hl=en)

## Format

The feed formats are CSV (comma-separated), TSV (tab-separated), PSV (pipe separated), and pipe separated.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important All feed files should be saved in a UTF-8 (not to be confused with UTF-8 with BOM) format else you receive an error during upload.

## Frequency

Once a week.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137203e78">CMS Field Display Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137203e81">Required</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137203e84">Important</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137203e87">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137203e90">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137203e94">EXample Data</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">address_line_1</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The street address of the store.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">123 Main St</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">business_name</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The name of the store.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">Stanford Mall Store</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">city</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The city of the store.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">Los Altos</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">country</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The country code of the store.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">US</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">hours</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">
              <p>The hours of the store's operation (1=Sunday, 7 = Saturday).</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field is not required, however, if this field is left blank for field mappings
                      (not create/edit) it will default to 8hrs.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">
              <p style="margin-bottom:0;">1:11:00:AM:7:00:PM,2:10:00:AM:8:00:PM,3:10:00:AM:8:00:PM,4:10:00:AM:8:00:PM,5:10:00:AM:8:00:PM,6:10:00:AM:8:00:PM,7:10:00:AM:8:00:PM</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">latitude</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The latitude of the store.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">Number</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">12.122474</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">longitude</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The longitude of the store.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">Number</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">123.457316</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">postal_code</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The zip code of the store.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">94022</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">primary_phone</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The phone number of the store.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">1-503-242-0037</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">store_code</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">A unique store identifier.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">abc-2036</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">address_line_2</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The additional address information.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">Shopping center ABC, Cross street DEF</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">allow_pickup_in_store</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">Buy online pick up in-store</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">Boolean</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">true | false</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">allow_ship_to_store</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">Buy online ship to store</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">Boolean</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">true | false</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">allow_try_at_store</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">Is it allowed to try at the store?</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">Boolean</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">true | false</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">CustomString0</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">For any new customer field which is not supported by Point of Sale, the custom string
              is used.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 "> </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">CustomString1</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">For any new customer field which is not supported by Point of Sale, the custom string
              is used.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 "> </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">facebook_url</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The URL of the store's Facebook page.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">https://www.facebook.com/store1'</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">local_time_offset</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">This specifies the store-specific time offset.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">"-07:00" for California stores</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">location_groups</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">List of pipe delimited location groups to which a store belongs to in SFOCI inventory
              services. </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">locgrp1|locgrp2</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">pinterest_url</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The URL of the store's Pinterest page.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">https://www.pinterest.com/store1'</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">product_scan_code_type</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The store-level product barcode type.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">GTIN, EPC, or GTIN-OR-EPC</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">state</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The state of the store.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">CA</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">store_description</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The description of the store.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">Los Altos Store</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">store_erp_configuration</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The store-specific ERP configuration.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">JSON</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">
              <p>'{"storeCustomerId":"PSERPCustomer","storeLocationId":"PSERPLocation",</p>
              <p style="margin-bottom:0;">"storeDepartmentId":"PSERPDepartment
                ","storeClassId":"PSERPClassID","storeTaxItemId":"PSERPTaxItemID"}'</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">store_events</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The in-store promotion or event text.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">Storewide 30% off from 22nd December to the year-end!!'</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">store_images</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The store image URLs. Multiple image URLs should be accepted when it is pipe-separated
              in the feed file.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">
              <p>http://a.mktgcdn.com/p/WRMSe.png|</p>
              <p style="margin-bottom:0;">http://a.mktgcdn.com/p/WRH7H2rx.png</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">store_type</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The store type. POS Supports outlet, warehouse, and regular store types.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 "> Regular</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">twitter_url</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The URL of the store's Twitter page.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">https://www.twitter.com/store1'</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">website</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The URL link of the store's website.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">www.store.com</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e78 ">youtube_url</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e81 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e84 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e87 ">The URL of the store's Youtube page.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e90 ">String</td>

            <td data-label="EXample Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d137203e94 ">https://www.youtube.com/store1'</td>

          </tr>
        </tbody>
      </table>

## Store Custom Fields

Stores have custom fields. By using these fields, the values that are entered can be printed on, for example, the receipts of a specified store (from the old receipt configuration) by using the tags assigned to them.

This can be configured in CMS by going to **Store Management** | **Stores**.

1. Either create a store by clicking on **CREATE** in the upper right or edit an existing one by clicking on the pencil icon to the right of the store.
2. Under Other Attributes, enter the information manually or use a [tag](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_print.htm&release=264.0.0&type=5 "Print tags are placeholder strings that dynamically display data in Point of Sale layouts. Add print tags to native or HTML text overlays to display information such as order totals, customer names, or store details. You can also use print tags in certain app-level settings.") that you wish to display associated with the store.
3. Click **UPDATE**.

Make sure that CustomString0 and CustomString1 are mapped correctly in your Stores Field Mappings. Refer to [Map Data Feed Fields](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5 "Set Field Mappings in Point of Sale to transform data from external sources into the format that Point of Sale uses. Field mappings use transformations and regular expressions. When you import data feeds, the field mappings ensure that your data is accurate and consistent. This consistency helps to streamline your retail operations.").

## Known Issues & Restrictions

- For columns that do not conform to the following feed spec names/values, we are able to apply field mappings and optionally field transformations so that product data gets indexed correctly.
- There are several fields that are common with Google Maps store feed spec, see [Create a bulk upload spreadsheet for Business Profiles](https://support.google.com/business/answer/3370250?rd=1#city).
- In the initial file upload, the required Target Fields (denoted by an asterisk) must be mapped so they can be available as columns. However, they don’t need to have values and just need to line up with the schema.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Fxample feed:

- [store.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/store.csv)
- [store-canada.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/store-canada.csv)
- [store-australia.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/store-australia.csv)