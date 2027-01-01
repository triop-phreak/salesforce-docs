---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8e9752fe4331d2f60ad40a849b9a5ae6ad970632350dfa6625d2ed4a0c3ff56
title: Create Products for Enhanced Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e75ba7750978b7dac3ee6657f15a0d75c34279f7788e9785fe662310e82202ad
description: Product master data is imported from an ERP system. Use the Product module to create additional product records.
products:
  - Consumer Goods
release: "264"
---
# Create Products for Enhanced Model

Product master data is imported from an ERP system. Use the Product module to create additional product records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11227e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e63 ">To create customer conditions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e63 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Products**, and then click **New**.
2. Select a record type, and then click **Next**.
3. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11227e128">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11227e131">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d11227e128 d11227e131 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Product Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Name of the product.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Category</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Category of the product.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Competitor's Product</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Indicates if a product is competitors' product. Competitors' products are
                  relevant for product surveys during calls.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Product Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Template to create the product. You can select from all active product
                  templates.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Consumer Goods Product Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Unique identifier of the product. Interfaced from an ERP system.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Product Short Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Identifier of the product. Interfaced from an ERP system.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Product Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>The options are:</p>
                  <ul>
                    <li>None</li>
                    <li>Commodity</li>
                    <li>Service</li>
                    <li>Advertising Material</li>
                    <li>Empty</li>
                    <li>Asset Type</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">GTIN</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Global Trade Item Number of the product. Interfaced from an ERP system. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Tax Classification</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Tax classification of a product. Interfaced from an ERP system. Use this
                    information to find conditions for price calculation of orders. The options are:</p>
                  <ul>
                    <li>None</li>
                    <li>Normal</li>
                    <li>Reduced</li>
                    <li>Full</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">State</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>State of a product. The options are:</p>
                  <ul>
                    <li>None</li>
                    <li>Preparation</li>
                    <li>Plan</li>
                    <li>Check</li>
                    <li>Startup</li>
                    <li>Active</li>
                    <li>Paused</li>
                    <li>Phase Out</li>
                    <li>Remainders</li>
                    <li>Passive</li>
                    <li>Deleted</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Asset Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Asset template associated with a product. You can select from active asset
                  templates that belong to the same sales org as the product.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d11227e128 d11227e131 ">Criteria</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Product Level</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Definition of the product hierarchy. The options are:</p>
                  <ul>
                    <li>Category</li>
                    <li>Sub Category</li>
                    <li>Brand</li>
                    <li>Sub Brand</li>
                    <li>Product Price Group</li>
                    <li>Product</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Pack Size</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Number of product units in a pack.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Pack Size Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Unit size of a packet of a product. The options are: </p>
                  <ul>
                    <li>None</li>
                    <li>pk</li>
                    <li>box</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Product Form</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Form of the product. The options are:</p>
                  <ul>
                    <li>None</li>
                    <li>Solid</li>
                    <li>Liquid</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Container Size</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Amount of product in a container.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Container Size Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Unit size of a container of a product. The options are:</p>
                  <ul>
                    <li>None</li>
                    <li>oz</li>
                    <li>l</li>
                    <li>ml</li>
                    <li>gal</li>
                    <li>m³</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Container Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Type of container of a product. The options are:</p>
                  <ul>
                    <li>None</li>
                    <li>Can</li>
                    <li>Bottle</li>
                    <li>Plastic</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d11227e128 d11227e131 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Description 1 Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Product description in the languages configured for the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Description 2 Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Additional product description languages configured for the sales
                  org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Short Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Short description of the product languages configured for the sales
                  org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d11227e128 d11227e131 ">Criterion Information</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Category</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Specifies a product's level as Category. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The sales org of the
                        product selected as category and the product created must be the
                        same.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Sub Category</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Specifies a product's level as Sub Category. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The sales org of the
                        product selected as sub category and the product created must be the
                        same.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Brand</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Specifies a product's level as Brand.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The sales org of the product
                        selected as brand and the product created must be the same.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Flavor</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Specifies a product's level as Sub Brand.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The sales org of the
                        product selected as flavor and the product created must be the
                        same.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Package</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Specifies a product's level as Product Price Group.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The sales org of
                        the product selected as package and the product created must be the
                        same.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Criterion 6 Product</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">
                  <p>Used only for products whose Product Level is Product.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The sales org
                        of the product selected as criterion 6 and the product created must be the
                        same.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d11227e128 d11227e131 ">States</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Delivery Valid From </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Date from which a product can be added to an order. The product has a
                  Delivery state.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Delivery Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Date on which a product can longer be added to an order. The product is no
                  longer in the Delivery state.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Field Valid From</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Date from which a product can be added to an order. The product has a Field
                  state. Field state ensures that the product appears in product overview when
                  products are added to disposal list of an order.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Field Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Date on which a product can longer be added to an order. The product is no
                  longer in the Field state.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">KAM Valid From</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Date from which a product can be added to an order. The product has a KAM
                  state. KAM state ensures that the product appears in product overview when it's
                  added to a customer contract.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">KAM Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Date on which a product can longer be added to an order. The product is no
                  longer in the KAM state.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">New Item Valid From</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Date from which a product can be added to an order. The product has a New
                  state. New products can be added to disposal list of orders for new item
                  promotions.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 "> New Item Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Date on which a product can longer be added to an order. The product is no
                  longer in the New state.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Fund Valid From</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Date from which a product can be added to an order. The product has a Fund
                  state. Funds can be anchored only on products with a valid Fund state.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Fund Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Date on which a product can longer be added to an order. The product is no
                  longer in the Fund state.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d11227e128 d11227e131 ">Asset Information</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Manufacturer</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Asset manufacturer's name.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Manufacturer Item Number</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Item number of an asset.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Estimated Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Estimated value of an asset.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Power Supply Connected</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Determines whether the assets need power supply.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Size</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Size of an
                  asset.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Height</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Height of an
                  asset.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e128 ">Weight</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11227e131 ">Weight of an
                  asset.</td>

              </tr>
            </tbody>
          </table>
4. Save your changes.

- **[Add Scan and Search to the Assessment Task Page in Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.retail_task_user_search_scan.htm&release=264.0.0&type=5)**  
    Add the search and scan options to the assessment task page to enable field reps to use the search bar or barcodes to search for a product on their mobile device.

#### See Also

- [_Salesforce Help_: Supported Barcodes](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_supported_barcodes.htm&type=5&language=en_US)