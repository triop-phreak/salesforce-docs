---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ae4e020aa4c2838fbdc0a931f0c43c67bdc288a480c385e9ec2b3e1dd52920b
title: Inventory Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_inventory_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_inventory_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fbd4566206f409dd8d1a7846d96c9d75d454ad755213a2897faf16918f1f9bd
description: Manage inventory settings in Point of Sale to use PredictSpring (Point of Sale), SPI, or Salesforce Omnichannel Inventory (SFOCI) as your inventory provider.
products:
  - Commerce
release: "264"
---
# Inventory Configuration

Manage inventory settings in Point of Sale to use PredictSpring (Point of Sale), SPI, or Salesforce Omnichannel Inventory (SFOCI) as your inventory provider.

Historically, Point of Sale has managed all inventory for online and in-store orders. As part of the 8.10.1 build release, Point of Sale now offers the ability to rely on an external system for online inventory availability. This is available through an SPI endpoint as well as a native integration with Salesforce Omnichannel Inventory (SFOCI). This article explains how to go to the configuration screen needed to change providers and any additional toggles associated with inventory checks. For information on SFOCI Integration via CMS, refer to this [Set Up Salesforce Omnichannel Inventory (OCI) Integration](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_oci.htm&release=264.0.0&type=5 "Point of Sale has native integration with Salesforce Omnichannel Inventory (OCI) to do live inventory checks for online orders. Learn how to configure POS and SFOMS to take advantage of this omnichannel capability.").

Retrieving store inventory information is also available with an API, it returns details for queried store and product ID(s).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note, this API accepts multiproduct IDs/store IDs in one call. [Learn more](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html#application-programming-interface-api)

1. In CMS, go to **Inventory > Inventory Configuration**.
2. Create or edit an existing configuration.
3. Complete the fields by referring to the table:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135541e89">Field</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135541e92">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e89 ">Provider</td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e92 ">
                    <p>Select the provider for this inventory configuration:
                    </p>
                    <ul>
                      <li>If PredictSpeing is selected, a <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&amp;release=264.0.0&amp;type=5" title="Create a robust user experience in the POS app by viewing product details such as search results and filters.">Product Feed</a> with online inventory
                        fields is required.</li>

                      <li>If SPI is selected, a <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_live_inventory_check.htm&amp;language=en_US" target="_blank"><u>live inventory check</u></a> needs to be configured.</li>

                      <li>If SFOCI is selected, the SF OMS connector needs to be configured in your <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_sfoms.htm&amp;release=264.0.0&amp;type=5" title="Discover the steps to configure the Salesforce Order Management System (OMS) in CMS. Point of Sale platform has an inbuilt Salesforce OMS connector. The connector is built on the best practices and collaboration with the Salesforce team.">Configure the Salesforce (SF) Order Management System (OMS) in CMS</a>.</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e89 ">Track Online Inventory</td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e92 ">If PredictSpring is selected as the Provider and this switch is enabled, it checks if inventory for online fulfillment products (that is, ship-to customer from an ecomm warehouse) is available before submitting an order. The ability to process an order is dependent on ‌availability. If this flag is disabled, an order can be submitted without checking for availability.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e89 ">Track Store Inventory</td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e92 ">If this flag is enabled, it checks if inventory for in-store fulfillment products (that is, take with, pick-up later) is available before submitting an order. The ability to process an order is dependent on ‌availability. If this flag is disabled, an order can be submitted without checking for availability.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e89 ">Is PredictSpring Master of Records</td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e92 ">If PredictSpring is selected as the provider and this switch is enabled, Point of Sale will be the source of truth for inventory.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e89 ">Enable Check Inventory</td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e92 ">If SFOCI is selected as the Provider and this switch is enabled, SFOCI checks online inventory availability.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e89 ">Enable Reserve Inventory</td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e92 ">If SFOCI is selected as the Provider and this switch is enabled, SFOCI reserves inventory if it's available if the order is placed.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e89 ">Enable Release Reservation</td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e92 ">If SFOCI is selected as the Provider and this switch is enabled, SFOCI immediately
                    releases a previously reserved online inventory if an order failure occurs (for example
                    payment error, order declined). If disabled, the reservation automatically releases after
                    four hours. For more information, see this <a href="https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_o_c_i_fulfill_reservation_single_output.htm" target="_blank"><u>OCIFulfillReservationSingleOutputRepresentation</u></a>.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e89 ">Location Group RefID</td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135541e92 ">If SFOCI is selected as the Provider, enter the SFOCI location group to be used for
                    checking online inventory. This is used to configure your fulfillment locations and
                    segment inventory. This can also be configured at the <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_creation.htm&amp;release=264.0.0&amp;type=5" title="Create stores and edit store details in Point of Sale CMS">Store Creation</a> and via <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store.htm&amp;release=264.0.0&amp;type=5" title="The Point of Sale store feed drives the functionality to find a nearby store for a user based either on the user’s location or a manually entered location by the user.">Store Feed</a>. By default, the
                    merchant-level is used, however, if store-level is also set, that is used as well.</td>

                </tr>
              </tbody>
            </table>

A location group is a group of places that are related. This is a set of places in a certain area or places that are part of a same brand or store. The location group provides an aggregate view of inventory availability across all the locations in the group.

## Frequently Asked Questions (FAQs)

Learn more information about Inventory Configuration in Point of Sale CMS.

### If SFOCI is set as the provider, what's the expected behavior for Ship to Home and Ship to Home from Current Store fulfillment method?

For Ship to Home (Auto Route), Point of Sale checks SFOCI. However, for Ship to Home from Current Store, Point of Sale checks store inventory instead as any in-store fulfillment method uses local inventory.