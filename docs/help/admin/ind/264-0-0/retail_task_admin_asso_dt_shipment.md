---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd47e29337cde2a636feaf11413f5a4c619b2bb75946e25c42377ce2e8ace9d0
title: Associate Delivery Task to Shipments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_asso_dt_shipment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_asso_dt_shipment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1de8a72a83a0771acf7a8de7c9f0089473013571e9c4ffc36b4da526da16b526
description: When you assign an action plan template to a visit, delivery tasks records are created. Associate this delivery task to shipments to define the products that’re required to be delivered during the visit.
products:
  - Consumer Goods
release: "264"
---
# Associate Delivery Task to Shipments

When you assign an action plan template to a visit, delivery tasks records are created. Associate this delivery task to shipments to define the products that’re required to be delivered during the visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7477e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7477e63 ">To use delivery task</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7477e63 ">Lightning Direct Store Delivery</td>

          </tr>
        </tbody>
      </table>

1. Click the delivery task from the Items list of Action Plan. Alternatively, from the App Launcher, find and open **Delivery Tasks** and select the delivery task record.
2. From the Shipments related list click **New**.
3. Create a new shipment and save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note Ensure that **Actual Delivery Date** of the shipment is not filled.
4. To add products to the shipments, click the newly created shipment and from the Product Transfer related list, click **New**.
5. Add the product details and save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note Ensure that you don’t select **Received** while creating product transfers. If you mark a product as received, delivery drivers won’t be able to complete the delivery.

#### See Also

- [_Salesforce Help_: Track Inventory Shipments in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_shipments.htm&type=5&language=en_US)
- [_Salesforce Help_: Product Request and Transfer Fields](https://help.salesforce.com/s/articleView?id=service.fs_part_requests_fields.htm&type=5&language=en_US)