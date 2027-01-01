---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6d6d71d0b06c003f086e22376d2b18cb27de26bf9ba8f1dc7d86eb3bc329fb4
title: Common Field Service Inventory Management Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_parts_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_parts_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c88ddcdc19ad6db00539505b81f5ea143a53383e77f75086896a551bc6637dbb
description: Learn how to perform everyday tasks in field service inventory management.
products:
  - Field Service
release: "264"
---
# Common Field Service Inventory Management Tasks

Learn how to perform everyday tasks in field service inventory management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

For more detailed step-by-step instructions, refer to the provided links.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:40%">
        <col style="width:40%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85300e75">I Want To...</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85300e78">How To Do It</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85300e81">Example</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Track the quantity of a particular product stored at a particular location</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <p>Create a product item record associated with the product and the location, and specify
              the quantity stored there.</p>
            <p>Helpful links:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_create_parts.htm&amp;release=264.0.0&amp;type=5" title="After you customize your field service inventory settings, track where your inventory is stored by creating product items.">Create Product Items to Represent Inventory</a></li>
            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">To track the number of wheelbarrows stored at Warehouse B, create a product item whose
            Location is Warehouse B and Product is Wheelbarrow.</td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Find out what’s in a particular location’s inventory</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <p>Look at the Product Items related list on the location record.</p>
            <p>Helpful links:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_create_locations.htm&amp;release=264.0.0&amp;type=5" title="Locations are places, like warehouses, customer sites, or work vehicles, where inventory is stored for a field service operation. Create locations so you can track the items stored there and restock when necessary.">Create Inventory Locations for Field Service</a></li>
            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">To find out what is stored in Warehouse A, look at the Product Items related list on
            the Warehouse A location record.</td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Find out the quantity of a particular part across all inventory locations</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <p>Look at the Product Items related list on the product record.</p>
            <p>Helpful links:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_create_parts.htm&amp;release=264.0.0&amp;type=5" title="After you customize your field service inventory settings, track where your inventory is stored by creating product items.">Create Product Items to Represent Inventory</a></li>
            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">To learn the number of wheelbarrows in your inventory and their locations, look at the
            Product Items related list on the Wheelbarrow product record.</td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Review changes to the stock of a particular product at a particular location</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <p>Look at the Product Item Transactions related list on the product item.</p>
            <p>Helpful
              links:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_product_transfers.htm&amp;release=264.0.0&amp;type=5" title="Product transfers track inventory movement between locations in field service. Learn how manage inventories with product transfers, and how product transfers interact with other inventory management records.">Guidelines for Transferring Inventory</a></li>
            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">To review the use, transfer, and restock of extra-large bolts at Warehouse C, look at
            the Product Item Transactions related list on the product item whose Product is Extra-Large
            Bolt and Location is Warehouse C.</td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Specify that a certain part is needed to complete a work order</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <p>Create a record in the Products Required related list on the work order.</p>
            <p>Helpful
              links:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_create_products_required.htm&amp;release=264.0.0&amp;type=5" title="If a work order needs to be completed by a carpenter with a hand saw, don’t assign it to an electrician with a voltmeter! Add products required to work types, work orders, and work order line items to ensure that the assigned service resource arrives with the right equipment.">Track Required Inventory in Field Service</a></li>
            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">To let the assigned technicians know that they need a forklift to complete work order
            #00046982, create a product required for the Forklift product on the work
            order.</td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Request more parts from another inventory location when my stock gets low</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <p>Create a product request to indicate what’s needed. Create a product request line item
              for each product requested.</p>
            <p>Helpful links:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_create_part_requests.htm&amp;release=264.0.0&amp;type=5" title="When your stock gets low or you need a part for a particular work order, create a product request. Product requests can be associated with work orders, work order line items, cases, and accounts. You can specify when and where the parts are needed, and divide the request into line items that each represent a needed part.">Request Inventory in Field Service</a></li>
            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">To request a restocking of 20 boxes of nails and 10 hammers for your service vehicle,
            Van A, create a product request for the Van A location. Include one product request line item
            for the nails, and another for the hammers.</td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Transfer parts between inventory locations</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <ol>
              <li>Create a product transfer. Make sure to specify the quantity, source location,
                destination location, and source product item (which represents the stock that the items
                are being transferred from). </li>

              <li>Create a shipment to track the transfer’s shipping details.</li>

              <li>Mark the product transfer received when the items arrive.</li>

            </ol>
            <p>Helpful links:</p>
            <ul>
              <li>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_create_product_transfers.htm&amp;release=264.0.0&amp;type=5" title="To fulfill a product request, create a product transfer. Product transfers track the movement of inventory from one field service location to another. The inventory numbers at your storage locations update automatically to reflect transfers.">Transfer Inventory in Field Service</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_product_transfers.htm&amp;release=264.0.0&amp;type=5" title="Product transfers track inventory movement between locations in field service. Learn how manage inventories with product transfers, and how product transfers interact with other inventory management records.">Guidelines for Transferring Inventory</a>
              </li>

            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">
            <p>To transfer 25 tires from Warehouse A to Warehouse B, create a product transfer with
              these settings:</p>
            <ul>
              <li dir="ltr">Source Location: Warehouse A</li>
              <li dir="ltr">Source Product Item: Warehouse A Tires</li>
              <li dir="ltr">Destination Location: Warehouse B</li>
              <li dir="ltr">Quantity: 25</li>
              <li dir="ltr">Quantity Unit of Measure: Each</li>
            </ul>
            <p dir="ltr">Create a shipment to track the shipping details for the tire transfer.
            </p>
            <p style="margin-bottom:0;" dir="ltr">Select <strong class="uicontrol">Received</strong> on the product transfer when the
              tires arrive at Warehouse B.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Transfer parts from an outside vendor to an inventory location</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <ol>
              <li>Create a product request, listing the outside vendor as the account.</li>

              <li>Create a product transfer. Make sure to specify the quantity, destination location, and
                product.</li>

              <li>Create a shipment to track the transfer’s shipping details.</li>

              <li>Mark the product transfer received when the items arrive.</li>

            </ol>
            <p>Helpful links:</p>
            <ul>
              <li>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_create_part_requests.htm&amp;release=264.0.0&amp;type=5" title="When your stock gets low or you need a part for a particular work order, create a product request. Product requests can be associated with work orders, work order line items, cases, and accounts. You can specify when and where the parts are needed, and divide the request into line items that each represent a needed part.">Request Inventory in Field Service</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_create_product_transfers.htm&amp;release=264.0.0&amp;type=5" title="To fulfill a product request, create a product transfer. Product transfers track the movement of inventory from one field service location to another. The inventory numbers at your storage locations update automatically to reflect transfers.">Transfer Inventory in Field Service</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_product_transfers.htm&amp;release=264.0.0&amp;type=5" title="Product transfers track inventory movement between locations in field service. Learn how manage inventories with product transfers, and how product transfers interact with other inventory management records.">Guidelines for Transferring Inventory</a>
              </li>

            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">
            <p>To transfer 20 safety glasses from your safety equipment provider to Service Van A,
              create a product request that lists your outside vendor as the Account. Then, create a
              product transfer with these settings:</p>
            <ul>
              <li dir="ltr">Product: Safety Glasses</li>
              <li dir="ltr">Destination Location: Service Van A</li>
              <li dir="ltr">Quantity: 20</li>
              <li dir="ltr">Quantity Unit of Measure: Each</li>
            </ul>
            <p>Because the items are coming from outside of your inventory, leave the Source Location
              and Source Product Item blank.</p>
            <p dir="ltr">Create a shipment to track the shipping details
              for the glasses transfer. </p>
            <p style="margin-bottom:0;">Select <strong class="uicontrol">Received</strong> on the product transfer
              when the glasses arrive at Service Van A.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Indicate that parts from your inventory were consumed while completing a work
            order</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <p>Create a product consumed record on the related work order.</p>
            <p>Helpful links:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_create_products_consumed.htm&amp;release=264.0.0&amp;type=5" title="Create products consumed to track the use or consumption of items from your inventory.">Track Inventory Consumption in Field Service</a></li>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_products_consumed.htm&amp;release=264.0.0&amp;type=5" title="When inventory is consumed as part of a work order, logging the consumption kicks off several behind-the-scenes changes. Learn how product consumption fits into your field service operation.">Guidelines for Consuming Inventory</a></li>
            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">
            <p>You used 15 bolts from your service van, Service Van A, to complete work order
              #00046982. To track the consumption, create a product consumed record on the work order with
              these settings:</p>
            <ul>
              <li dir="ltr">Product Item: Service Van A Bolts</li>
              <li dir="ltr">Quantity Consumed: 15</li>
            </ul>
            <p style="margin-bottom:0;">The product item quantity is automatically reduced by 15 to reflect that the bolts are
              no longer in stock.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Track the return of a customer product</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <p>Create a return order that lists the related case, order, or product. </p>
            <p>Helpful
              links:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_create_return_orders.htm&amp;release=264.0.0&amp;type=5" title="return orders to facilitate the return and repair of items that were sold to customers or supplied to field service workers.">Track Customer Returns in Field Service</a></li>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_return_order_settings.htm&amp;release=264.0.0&amp;type=5" title="Learn about common return scenarios and how to log them in Field Service. Use return orders to track customer returns, customer repairs, or inventory returning from a mobile worker’s van stock to a warehouse or supplier.">Guidelines for Tracking Customer Returns</a></li>
            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">
            <p>A customer creates a case from the customer site to return a glass door. To track
              the return, create a return order which lists the related Order. Add a return order
              line item that lists the corresponding Order Product for the glass door. </p>
            <p style="margin-bottom:0;">Create a
              product transfer to track the return of the product to the warehouse. Upon its
              arrival, increase the quantity on the glass door product item by 1.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Track the repair of a customer product</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <ol>
              <li>Create a work order to repair the product.</li>

              <li>Create a return order that tracks the return of the product to the repair
                workshop.</li>

              <li>When the product is repaired, create a product transfer to track the return of
                the product back to the customer.</li>

            </ol>
            <p>Helpful links:</p>
            <ul>
              <li>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_create_return_orders.htm&amp;release=264.0.0&amp;type=5" title="return orders to facilitate the return and repair of items that were sold to customers or supplied to field service workers.">Track Customer Returns in Field Service</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_return_order_settings.htm&amp;release=264.0.0&amp;type=5" title="Learn about common return scenarios and how to log them in Field Service. Use return orders to track customer returns, customer repairs, or inventory returning from a mobile worker’s van stock to a warehouse or supplier.">Guidelines for Tracking Customer Returns</a>
              </li>

            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">
            <p>A customer calls your company to request a repair of their front gate. Create a
              work order, and then create an associated return order that tracks the return of the
              gate to the workshop.</p>
            <p style="margin-bottom:0;">After the gate is repaired, mark the work order complete.
              Create a product transfer to track the return of the gate from the workshop to the
              customer.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="I Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e75 ">Track the return of unused inventory from my stock back to the warehouse</td>

          <td data-label="How To Do It" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e78 ">
            <p>Create a return order that lists the unused inventory in the Product or Product
              Item field.</p>
            <p>Helpful links:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_create_return_orders.htm&amp;release=264.0.0&amp;type=5" title="return orders to facilitate the return and repair of items that were sold to customers or supplied to field service workers.">Track Customer Returns in Field Service</a></li>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_return_order_settings.htm&amp;release=264.0.0&amp;type=5" title="Learn about common return scenarios and how to log them in Field Service. Use return orders to track customer returns, customer repairs, or inventory returning from a mobile worker’s van stock to a warehouse or supplier.">Guidelines for Tracking Customer Returns</a></li>
            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d85300e81 ">
            <p>To prepare for an on-site installation appointment, create a product request for
              three motors. Upon arriving at the site, you learn that only two motors are needed. To
              return the unwanted motor to the main warehouse, create a return order with one line
              item that lists the motor in the Product field.</p>
            <p style="margin-bottom:0;">After the motor is returned to the
              warehouse, increase the quantity of the motor product item by 1.</p>
          </td>

        </tr>
      </tbody>
    </table>