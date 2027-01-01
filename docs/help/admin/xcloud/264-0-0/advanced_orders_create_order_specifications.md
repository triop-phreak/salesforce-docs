---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bab4a8142e74fec04eb79d5a19bcdae99d6b60c8b47d110f2e037393fefd745
title: Create Order Specifications for Advanced Orders for Telesales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_order_specifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_order_specifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cdaf358f70208e844fe7ccbf1ba2b4288ee3403515c3776262e37b0e2599d21
description: Create the order template that sets an order's rules, valid dates, delivery logic, and product authorization.
release: "264"
---
# Create Order Specifications for Advanced Orders for Telesales

Create the order template that sets an order's rules, valid dates, delivery logic, and product authorization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d4016e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4016e79 ">To create order specifications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4016e79 ">Order Capture for Manufacturing</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Order Specification**.
2. Click **New**.
3. Enter the required details.
    
     
    | Field | Description |
    | --- | --- |
    | Name | Name of the order specification (order template). |
    | Description | Description of the order specification. |
    | Internal Organization Unit | Business unit (IOU) that owns and scopes this order specification. |
    | Usage Type | Business process that the template applies to. |
    | Document Type | Type of order document; distinguishes Direct Store Delivery (DSD) from non-DSD orders. |
    | Display Sequence | Numeric value setting the display sequence of templates in UI lists. |
    | Valid From | Start date from which the specification is valid. |
    | Valid To | End date until which the specification is valid. |
    | Active | Indicates whether the template is active. |
    | Is Deletion Allowed | Determines whether draft orders created from this template can be deleted. |
    | Referenced Approval Status | Order statuses that mark an approval-required phase. |
    | Fulfillment Account Required | Specifies whether a Wholesaler or Broker account (FulfillmentAccountId) is required on the order for indirect ordering scenarios. |
    | Allowed Orderer Types | Types of orderers allowed (Direct/Indirect). Validates against AccountRole.AllowedOrdererType on the ordering account. |
    | Lookback Period In Days | Number of past days to evaluate historical orders when generating product and quantity suggestions. |
    | Is Product Field Status Considered | Indicates whether field status is evaluated when building product proposal lists. |
    | Delivery Date Calculation | Calculation rule used to calculate and validate order delivery dates. |
    | Should Check Delivery Date | Indicates whether the delivery date is validated. |
    | Should Consider Lead Time | Includes lead-time considerations in delivery date calculations. |
    | Should Consider Saturday | Indicates whether delivery is allowed on a Saturday. |
    | Should Consider Sunday | Indicates whether delivery is allowed on a Sunday. |
    | Max Lead Time | Maximum lead time (in days) for delivery date calculation and validation. |
    | Min Lead Time | Minimum lead time (in days) for delivery date calculation and validation. |
    | Include Authorization List | Enable to show the account's store assortment products on the order screen. When enabled, the order screen displays the products authorized for the ordering account through its store assortments. |
    | Location Authorization List | Enable to show location assortment products, the products stocked at the warehouse or distribution center that supplies the account. Use this in addition to Include Authorization List for direct store delivery flows. |
    | Authorization List Finding | Method the product authorization and listing algorithm uses to determine which products a customer can order. |
4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)

Note Assortments don't appear on the order screen unless you enable authorization listing on the order specification.

For every field on the order specification and its allowed values, see the [Order Capture object reference](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/references/advanced-orders-for-telesales-objects/data-model.html).