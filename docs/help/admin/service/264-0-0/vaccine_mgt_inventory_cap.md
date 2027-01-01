---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20873729045f58abfdc5ce3dd663bc922da35dd44e83d1f4f7d995967c56ac35
title: Vaccine Inventory Management Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_mgt_inventory_cap.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_inventory_cap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d18883f098bbaa7049a050db2cee548294f7d4f81c890bb953e3846e659fa3be
description: Help assure availability and maintenance of adequate stock levels, reduce wastage, and accurately forecast demand.
products:
  - Salesforce Platform
release: "264"
---
# Vaccine Inventory Management Capabilities

Help assure availability and maintenance of adequate stock levels, reduce wastage, and accurately forecast demand.

## SUPPLY DISTRIBUTION COORDINATION

Ability to surface enterprise resource planning (ERP) capability and data to manage inventory, logistics, storage, as well as vaccine manufacturing, batch, and lot management. Additional ability to trace recalled batches and remove them from inventory and notify along the chain.

Variations

Pharmaceutical companies apply their ERPs likely batch information. Pharmacies also manage their inventory and usage per patient in their system. Distributors track which batches are shipped and where.

Technical Capability

Primarily an integration capability with Mulesoft or an appropriate technology to surface the data.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e77">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e80">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e77 ">
                  <ul>
                    <li>Service Cloud</li>

                    <li>Sales Cloud</li>

                    <li>Health Cloud</li>

                    <li>Mulesoft</li>

                    <li>Lightning Connect</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e80 ">
                  <ul>
                    <li>Order Management</li>

                    <li>Intelligent Sales for Health Cloud</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## VACCINE ORDER MANAGEMENT

Ability to capture an order for vaccines including the type of vaccine, quantity, supplier, delivery location, and more. Visibility of the orders, the life-cycle status, and expected delivery time frames. Also, the ability to place orders based on per-defined templates.

Variations

Pharmaceutical companies and distributors-related order lifecycle. Clinical teams related to order placement vaccines.

Technical Capability

Integrate with vaccine supplier’s systems to support order management. Consolidate order data to identify pressure points in demand and cross reference with population cohorts by region.

You can apply Salesforce's native order and asset management capabilities for order creation.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e189">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e192">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e189 ">
                  <ul>
                    <li>Service Cloud</li>

                    <li>Sales Cloud</li>

                    <li>Health Cloud</li>

                    <li>Mulesoft</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e192 ">
                  <ul>
                    <li>Sales</li>

                    <li>Order Management</li>

                    <li>Intelligent Sales for Health Cloud</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## VACCINE ORDER FULFILLMENT

Ability to interface with a vaccine supplier's system to manage the order. This should include the ability to submit the order, check order status or cancel, and modify the order.

Variations

Pharmaceutical companies and distributors related to the order lifecycle. Clinical teams related to order placement vaccines.

Technical Capability

Integrate with vaccine supplier’s enterprise resource planning (ERP) and supply chain systems. This is largely dependent on the vaccine supplier’s capabilities. If they provide an electronic order capture system, it might be possible to interface with the supplier's system directly to place the orders.

You can use Salesforce's native order and asset management capabilities for order capture.

You can use Intelligent Sales for inventory management

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e304">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e307">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e304 ">
                  <ul>
                    <li>Service Cloud</li>

                    <li>Sales Cloud</li>

                    <li>Health Cloud</li>

                    <li>Mulesoft</li>

                    <li>Experience Cloud</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e307 ">
                  <ul>
                    <li>Sales</li>

                    <li>Order Management</li>

                    <li>Intelligent Sales for Health Cloud</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## VACCINE INVENTORY MANAGEMENT

Ability to track inventory that is available for distribution or for treatment. Information stored should include all relevant data required for inventory, including batch, manufacturer, lot, handling, expiration, and storage.

Variations

Pharmaceutical companies with a requirement to monitor inventory availability. Departments of health that require a view of vaccine availability across suppliers to assist with allocation planning.

Technical Capability

Integrate with vaccine supplier’s enterprise resource planning (ERP) and supply chain systems. This is largely dependent on the vaccine suppliers capabilities. If they provide an electronic order capture system, it might be possible to directly interface with the supplier's system to place the orders.

You can use Salesforce's native order and asset management capabilities for order capture.

You can use Intelligent Sales for inventory management.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e422">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e425">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e422 ">
                  <ul>
                    <li>Service Cloud</li>

                    <li>Sales Cloud</li>

                    <li>Health Cloud</li>

                    <li>Mulesoft</li>

                    <li>Lightning Connect</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e425 ">
                  <ul>
                    <li>Order Management</li>

                    <li>Intelligent Sales for Health Cloud</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## VACCINE ORDER TRACKING

Ability to check the status of an order and the timing of delivery. The use case might include bulk order tracking for regions and states or patient order tracking for clinicians.

Variations

Department of health requirement to view and influence order distribution and prioritization at a macro level. Requirement by Clinical vaccine administrators to monitor delivery and supply levels that may impact scheduling capacity.

Technical Capability

Integrate with vaccine supplier’s enterprise resource planning (ERP) and supply chain systems. Integration is dependent on vaccine supplier capabilities, using an electronic order capture system, or the potential for direct interface with a supplier’s system for order placement.

You can use Salesforce’s native order and asset management for order capture.

You can use Intelligent Sales for inventory management.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e537">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e540">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e537 ">
                  <ul>
                    <li>Service Cloud</li>

                    <li>Sales Cloud</li>

                    <li>Health Cloud</li>

                    <li>Mulesoft</li>

                    <li>Experience Cloud</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e540 ">
                  <ul>
                    <li>Sales</li>

                    <li>Order Management</li>

                    <li>Intelligent Sales for Health Cloud</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## INVENTORY FORECASTING & REPORTING DASHBOARD

Ability to see key statistics related to vaccines and population needs and inventory. For example, inventory burn rate, supply availability, demand by region, population, or entity.

Variations

All ecosystem players need robust analytics. For example, pharmaceutical companies for supply and demand and regional monitoring, departments of public health for consumption and demand by region in context with testing, and clinical administration to redirect demand based on availability to plan effectively.

Technical Capability

You can use Tableau and Einstein to track the inventory burn rate and perform predictive modeling on vaccine demand.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:100%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14153e648">Products</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d14153e648 ">
                  <ul>
                    <li>CRM Analytics</li>

                    <li>Tableau</li>

                    <li>Mulesoft</li>

                    <li>Public Health Command Center</li>

                    <li>Platform</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Vaccine Management Capabilities](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_capabilities.htm&release=264.0.0&type=5 "Vaccine management capabilities show you how Salesforce products and features are combined to expand your organization’s capabilities.")
- [Safety Cloud](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_overview.htm&release=264.0.0&type=5 "Safety Cloud helps organizations deliver safer in-person experiences for event staff, volunteers, and attendees.")
- [Vaccine Management Blueprint](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_blueprint.htm&release=264.0.0&type=5 "Get key product and industry information you can use to build vaccine management solutions.")
- [Vaccine Management Users](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_users.htm&release=264.0.0&type=5 "Depending on what role you play in vaccination, your needs are different.")