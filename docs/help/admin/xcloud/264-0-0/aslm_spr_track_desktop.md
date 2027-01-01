---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2b4cc93424f469959f0ce5a38b6fbef5a0466a9bac96c0f2d693134e07b99d1
title: Create a Part Return Request Using Desktop
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_spr_track_desktop.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_spr_track_desktop.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88ee1fd611cfd3ed64bd2e4dbbb8f713beb2010ebe965535afb08cd631bee676
description: Service teams can create a part return request for one or more products related to a work order. For each part that must be returned, they can specify the dealer details, source and destination location, and the reason for the return. Each part return request can contain multiple requests for all the parts that the manufacturer is expecting back.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Part Return Request Using Desktop

Service teams can create a part return request for one or more products related to a work order. For each part that must be returned, they can specify the dealer details, source and destination location, and the reason for the return. Each part return request can contain multiple requests for all the parts that the manufacturer is expecting back.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32670e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32670e59 ">To create a part return request:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32670e59 ">Manage Service Part Returns</td>
          </tr>
        </tbody>
      </table>

Before you create a part return request, associate a price book and products with the work order. Add the product to the standard price book, and then the new price book. The work order must be updated with information such as the contact details and source and destination locations. Associate the related work order line items with the work order.

1. Create a service appointment.
    1. From the App Launcher, find and select **Service Appointments**.
    2. Click **New**.
    3. To associate the work order with this service appointment, select **Work Order** as the parent record.
    4. Search for and select the work order.
        
        The work order details are updated in the Parent Record field.
    5. Select the start and end dates for the appointment.
    6. Save your changes.
        
        A service appointment is created with the associated work order details.
2. Create a part return request.
    1. From the service appointment, select the work order specified in the Parent Record field.
    2. On the work order record, from the Quick Actions menu, select **New Service Part Return**.
    3. Enter the details, and click **Next**.
        
        If you had selected an account in the work order, the account name is automatically populated.
    4. To add the details of the part that’s returned, click **Add Product**.
    5. Select a product.
        
        You can select only a product that’s listed in the work order line item details.
    6. Enter the quantity of the product that you want to return.
        
        The quantity can’t exceed the value specified in the work order line items.
    7. If needed, select the reason for the return.
    8. If needed, in Description, add some information.
    9. Save and submit the request.

The return order and return order line item for the work order are automatically created and added to the Details tab on the work order line item. The return order contains the account details, whereas the return order line item contains the product and quantity details.