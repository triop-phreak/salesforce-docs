---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 919b269633ce12e7a85167fe4e554a9b24f380fe7b90786c570740d70bc60303
title: Data Mappings for Promotion Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/loyalty_personalization_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.loyalty_personalization_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc9ce91e53950927416350057d8d4890d042cf784963005ff89fa4e736238efa
description: After you configure your website data stream, associate the relevant data lake objects (DLOs) to data model objects (DMOs).
products:
  - Marketing
release: "264"
---
# Data Mappings for Promotion Personalization

After you configure your website data stream, associate the relevant data lake objects (DLOs) to data model objects (DMOs).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Real-Time Offer Management. Additionally, you need Data Cloud and Salesforce Personalization.</td></tr></tbody></table>

## Map Website Connector Object Fields

Complete these mappings for your website data stream.

- Contact Point Email Data Mapping
- Identity Data Mapping
- Engagement Mapping

See [Map Website Connector Object Fields](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#map-website-connector-object-fields).

These are the required engagement mappings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15690e101">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15690e104">DLO Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15690e107">Map to DMO</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15690e110">DMO Field</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" rowspan="15" style="vertical-align:top;" headers="d15690e101 ">All Event Data</td>

            <td data-label="DLO Field" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d15690e104 ">dateTime</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Created Date</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Engagement Date Time</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Order Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Created Date</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Order Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Engagement Date Time</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Sales Order Product Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Created Date</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Created Date</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Engagement Date Time</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d15690e104 ">deviceId</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Individual</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Order Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Individual</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Sales Order Product Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Individual</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Individual</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d15690e104 ">eventId</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product Browse Engagement ID (primary key)</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Order Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product Order Engagement ID (primary key)</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Sales Order Product Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Sales Order Product Engagement ID (primary key)</td>

          </tr>
          <tr class="">
            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Shopping Cart Engagement ID (primary key)</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d15690e101 ">Cart Item</td>

            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">catalogObjectId</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">catalogObjectType</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product Category</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">currency</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Currency</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">event type</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Engagement Type</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">interactionName</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Engagement Channel Action</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">price</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product Price</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">quanity</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Shopping Cart Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product Quantity</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d15690e101 ">Catalog</td>

            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">attributeProductSku</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product SKU</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">eventType</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Engagement Type</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">id</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">interactionName</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Engagement Channel Action</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">PersonalizationContentId</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Personalization Content</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">PersonalizationId</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Personalization</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">type</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Browse Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product Browse Event Type</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d15690e101 ">Order</td>

            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">eventType</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Order Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Engagement Type</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">interactionName</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Order Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Engagement Channel Action</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">orderCurrency</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Order Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Currency</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">orderId</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Order Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Correlation ID</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">orderTotalValue</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Order Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Net Order Amount</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">orderTotalValue</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Product Order Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Total Product Amount</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d15690e101 ">Order Item</td>

            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">catalogObjectId</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Sales Order Product Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">eventType</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Sales Order Product Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Engagement Type</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">orderEventId</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Sales Order Product Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product Order Engagement</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">price</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Sales Order Product Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Product Price Amount</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">quanity</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Sales Order Product Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Ordered Quantity</td>

          </tr>
          <tr class="">
            <td data-label="DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e104 ">totalPrice (formula field)</td>

            <td data-label="Map to DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e107 ">Sales Order Product Engagement</td>

            <td data-label="DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15690e110 ">Total Line Amount</td>

          </tr>
        </tbody>
      </table>