---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee8a1b89388d590e6111f7b1e376960c7fe5ee92cae12601d5f9365da11ace73
title: Track Customer Returns in Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_create_return_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_create_return_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bed04ef3feaf786a09ae7fc9cd72354b76714e269a4dda293f5367647a963432
description: return orders to facilitate the return and repair of items that were sold to customers or supplied to field service workers.
products:
  - Field Service
release: "264"
---
# Track Customer Returns in Field Service

_return orders_ to facilitate the return and repair of items that were sold to customers or supplied to field service workers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90375e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90375e82 ">To create return orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90375e82 ">Create on return orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90375e82 ">To view return order line items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90375e82 ">Read on return orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90375e82 ">To create, update, or delete return order line items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90375e82 ">Edit on return orders</td>

          </tr>
        </tbody>
      </table>

1. From the Return Orders tab or the Return Orders related list on a record, click **New**.
2. Enter an account and contact associated with the return order.
3. Enter an associated product request. For example, if a mobile worker is returning an unused item, select the related product request that the product was intended to fulfill.
4. In the Returned By field, select the user returning the items.
5. Enter a source and destination location, if applicable. For example, if the return order tracks the return of products from a customer’s facility to your main warehouse, select the warehouse as your destination location.
6. Enter a shipment type, address, and the date the returned products are expected to arrive at the destination location. The Ship From Address represents the location of the items at the start of the return or repair. For example, if a customer is returning an item, enter the customer’s address.
7. Add notes or context about the return in the Description field.
8. Save your changes.
9. In the Return Order Line Items related list, add a line item for each product being returned.
    1. Click **New**.
    2. To represent the items being returned, fill out one of more of the following fields: Asset, Order Product, Product, Product Item, and Product Request Line Item.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note If you enter a product item, select the product item associated with the source location of the returned items.
    3. Enter a quantity and unit of measure. If a product or product item is selected, the unit of measure is autopopulated.
    4. Select a reason for the return.
    5. In the Processing Plan field, indicate what should happen to the returned item.
    6. In the Repayment Method field, indicate how the owner should be reimbursed for the return. If the return order is tracking the return of items from van stock to an inventory location, you’ll probably leave this field blank.
    7. If needed, update the source and destination location. These are inherited from the return order, but can be updated.
    8. Add notes or context about the returned items in the Description field.
    9. Save your changes.

- **[Guidelines for Tracking Customer Returns](https://help.salesforce.com/s/articleView?id=service.fs_return_order_settings.htm&release=264.0.0&type=5)**  
    Learn about common return scenarios and how to log them in Field Service. Use return orders to track customer returns, customer repairs, or inventory returning from a mobile worker’s van stock to a warehouse or supplier.

#### See Also

- [Return Order Fields](https://help.salesforce.com/s/articleView?id=service.fs_return_order_fields.htm&release=264.0.0&type=5 "Return orders and return order line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")