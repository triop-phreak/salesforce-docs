---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3392fe6544f3aa38d5eb2728cdcc194895644871de138af63f00852774870d2
title: Customize Inventory Settings in Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_parts_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_parts_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 753fd70c7b260b1cd68bd9a4294defc9c79d395ff9fc61dfd067b1153628333a
description: To control how your team manages inventory, customize page layouts and assign user permissions.
products:
  - Field Service
release: "264"
---
# Customize Inventory Settings in Field Service

To control how your team manages inventory, customize page layouts and assign user permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109253e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e72 ">To edit page layouts and set field history tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e72 ">To create and edit users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e72 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. Assign user permissions.
    
     
    | Users Who Will... | Need These Permissions |
    | --- | --- |
    | Enable Field Service | Customize Application |
    | View the Locations, Products, Product Items, Product Requests, Product Transfers, Return Orders, or Shipments tab and records | Read on the object |
    | Create, edit, or delete locations, products, product items, product requests, product transfers, return orders, or shipments | Create, Edit, or Delete on the object |
    | Add products required to work orders, work order line items, or work types | Edit on work orders, work order line items, or work types |
    | Create, edit, or delete products consumed on work orders or work order line items | Create on work orders AND Read on product items |
    | View product item transactions | Read on product items |
    | Edit product item transactions | Edit on product items |
    | Create addresses for locations | Create on Addresses |
2. Customize the fields and related lists on the following objects’ page layouts.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note If you have your own field service terminology, remember that you can rename an object’s tab and labels. In Setup, select **Rename Tabs and Labels**, and enter your own term for the object you’d like to rename.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:80%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109253e235">Page Layout</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109253e238">Recommended Customizations for Inventory Management</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Location</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <ul>
                    <li>Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_locations_fields.htm&amp;release=264.0.0&amp;type=5">fields</a>.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                            <ul>
                              <li dir="ltr">Add the Inventory Location field so you can track where inventory is
                                stored.</li>
                              <li dir="ltr">Add the Mobile Location field so you can flag mobile locations such as
                                service vehicles.</li>
                              <li dir="ltr">If you plan to create location hierarchies, add the Parent Location
                                field, and optionally the read-only Root Location and Hierarchy Level fields.</li>
                              <li dir="ltr">Optionally, customize the values in the Location Type field. Its
                                out-of-the-box values are Warehouse, Van, Site, and Plant.</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </li>

                    <li>Confirm that your layout includes the desired related lists:<ul>
                        <li dir="ltr">The Addresses related list shows addresses related to the location, such
                          as billing and shipping addresses.</li>
                        <li dir="ltr">The Assets related list shows assets at the location.</li>
                        <li dir="ltr">The Associated Locations related list shows related accounts.</li>
                        <li dir="ltr">The Child Locations related list shows locations within the location,
                          such as vehicles which are parked at a warehouse when not in use.</li>
                        <li>The Maintenance Plans related list shows maintenance plans linked to the
                          location.</li>
                        <li dir="ltr">The Product Items related list shows product items (inventory) stored at
                          the location.</li>
                        <li>The Product Transfers (Source) related list shows product transfers that originated
                          at the location.</li>
                        <li>The Product Transfers (Destination) related list shows product transfers in which
                          items were transferred to the location.</li>
                        <li dir="ltr">The Service Territory Locations related list shows related service
                          territories, which usually indicates that the location is within the territory.</li>
                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Address</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <ul>
                    <li>Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_locations_fields.htm&amp;release=264.0.0&amp;type=5">fields</a>, which
                      appear in the Addresses related list on locations.</li>

                    <li>Optionally, customize the values in the Address Type field. Its default values are
                      Mailing, Shipping, Billing, and Home.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Associated Location</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <p>Associated locations let you associate multiple accounts with one location. For
                    example, a shopping center location may have multiple customer accounts.</p>
                  <ul>
                    <li>Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_locations_fields.htm&amp;release=264.0.0&amp;type=5">fields</a>, which appear in the Associated Locations related
                      list on locations and accounts.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Product</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <ul>
                    <li>Confirm that your layout includes the following related lists:<ul>
                        <li>The Product Items related list shows product items that track the storage of the
                          product in an inventory location.</li>
                        <li>The Return Order Line Items shows return order line items that track the return or
                          repair of the product.</li>
                      </ul>

                    </li>

                    <li>Define values for the Quantity Unit of Measure picklist field, which comes with one
                      value (Each). These values are reflected in the Quantity Unit of Measure field on
                      product items, product request line items, product transfers, products consumed, and
                      products required.<ol>
                        <li>From Setup, enter <kbd>Products</kbd> in the Quick Find box, then
                          select <strong class="uicontrol">Fields</strong> under Products.</li>
                        <li>Click <strong class="uicontrol">Quantity Unit of Measure</strong>.</li>
                        <li>In the Quantity Unit of Measure Picklist Values related list, click
                          <strong class="uicontrol">Edit</strong> to change the default or <strong class="uicontrol">New</strong> to
                          add values. For example, you may need values like Kilograms or Liters.
                        </li>
                        <li>Save your changes.</li>
                      </ol>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Product consumed</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_parts_fields.htm&amp;release=264.0.0&amp;type=5">fields</a> that appear in the Products Consumed related
                  list.</td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Product item</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <ul>
                    <li>Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_parts_fields.htm&amp;release=264.0.0&amp;type=5">fields</a>.</li>

                    <li>Confirm that your layout includes the following related lists.<ul>
                        <li>The Product Item Transactions related list automatically tracks the replenishment,
                          consumption, and adjustment of product items.</li>
                        <li>The Product Transfers related list shows transfers of the inventory.</li>
                      </ul>

                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Product item transaction</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_parts_fields.htm&amp;release=264.0.0&amp;type=5">fields</a> that appear in the Product Item Transactions related list.</td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Product request</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <ul>
                    <li>Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_part_requests_fields.htm&amp;release=264.0.0&amp;type=5">fields</a>.</li>

                    <li>Optionally, customize the Status field values. The default values are Draft,
                      Submitted, and Received.</li>

                    <li>Confirm that your layout includes the following related lists.<ul>
                        <li>The Product Transfers related list shows transfers that are created to fulfill the
                          request.</li>
                        <li>The Product Request Line Items related list shows the request’s line items (each
                          associated with a product).</li>
                        <li>The Return Orders related list shows return orders associated with the
                          request.</li>
                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Product request line item</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <ul>
                    <li>Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_part_requests_fields.htm&amp;release=264.0.0&amp;type=5">fields</a>.</li>

                    <li>Optionally, customize the Status field values. The default values are Draft,
                      Submitted, and Received.</li>

                    <li>Confirm that your layout includes the following related lists:<ul>
                        <li>The Product Transfers related list shows transfers created to fulfill the
                          request.</li>
                        <li>The Return Order Line Items related list shows return order line items associated
                          with the product request line item.</li>
                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Product required</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_parts_fields.htm&amp;release=264.0.0&amp;type=5">fields</a> that appear in the Products Required related
                  list.</td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Product transfer</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <ul>
                    <li dir="ltr">Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_part_requests_fields.htm&amp;release=264.0.0&amp;type=5">fields</a>. The
                      default layout includes only some of the available fields.</li>

                    <li dir="ltr">Optionally, customize the Status field values. The default values are Ready
                      for Pickup and Completed.</li>

                    <li dir="ltr">Confirm that your layout includes the Product Item Transactions related
                      list, which automatically tracks the replenishment, consumption, and adjustment of the
                      product items being transferred.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Return order</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <ul>
                    <li dir="ltr">Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_return_order_fields.htm&amp;release=264.0.0&amp;type=5" title="Return orders and return order line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.">fields</a>.</li>

                    <li dir="ltr">Confirm that your layout includes the following related lists:<ul>
                        <li>The Product Transfers related list shows product transfers related to the
                          return</li>
                        <li>The Return Order Line Items related list shows subdivisions of the return, each
                          associated with a specific product</li>
                        <li>The Work Orders related list shows work orders related to the return</li>
                        <li>The Work Order Line Items related list shows work order line items related to the
                          return</li>
                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Return order line item</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <ul>
                    <li dir="ltr">Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_return_order_fields.htm&amp;release=264.0.0&amp;type=5">fields</a>.</li>

                    <li dir="ltr">Confirm that your layout includes the following related lists:<ul>
                        <li>The Product Transfers related list shows product transfers related to the
                          return</li>
                        <li>The Work Orders related list shows work orders related to the return</li>
                        <li>The Work Order Line Items related list shows work order line items related to the
                          return</li>
                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">Shipment</td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <ul>
                    <li dir="ltr">Arrange the <a href="https://help.salesforce.com/s/articleView?id=service.fs_part_requests_fields.htm&amp;release=264.0.0&amp;type=5">fields</a>.</li>

                    <li dir="ltr">Optionally, customize the Status field values. The default values are
                      Shipped and Delivered.</li>

                    <li dir="ltr">Confirm that your layout includes the Product Transfers related list, which
                      shows transfers that the shipment fulfills.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e235 ">
                  <p>Work order</p>
                  <p style="margin-bottom:0;">Work order line item</p>
                </td>

                <td data-label="Recommended Customizations for Inventory Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d109253e238 ">
                  <p>Confirm that your layouts include the following related lists.</p>
                  <ul>
                    <li>The Products Required related list shows products needed to complete the work.</li>
                    <li>The Products Consumed related list shows product items used to complete the
                      work.</li>
                    <li dir="ltr">The Product Requests related list shows product requests created to ensure
                      that the assigned service resources have the parts they need to complete the work.</li>
                    <li>The Product Request Line Items related list shows product request line items
                      associated with the work.</li>
                    <li>The Return Orders related list shows return orders associated with the work.</li>
                    <li>The Return Order Line Items related list shows return order line items associated
                      with the work.</li>
                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
3. Make the following tabs visible to your users:
    
    - Locations
    - Products
    - Product Items
    - Product Requests
    - Product Request Line Items
    - Product Transfers
    - Return Orders
    - Shipments
    
    You can add the tabs to a custom app or instruct users to add them in Salesforce.

#### See Also

- [Product Item and Inventory Fields](https://help.salesforce.com/s/articleView?id=service.fs_parts_fields.htm&release=264.0.0&type=5 "Product items, product item transactions, products required, and products consumed have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")
- [Product Request and Transfer Fields](https://help.salesforce.com/s/articleView?id=service.fs_part_requests_fields.htm&release=264.0.0&type=5 "Product requests, product request line items, product transfers, and shipments have these fields. Some fields aren’t visible or editable depending on your page layout and field-level security settings.")
- [Location Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_locations_fields.htm&release=264.0.0&type=5 "Locations, addresses, and associated locations have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")