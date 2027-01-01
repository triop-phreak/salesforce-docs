---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29b2c095a2dfb16931942a57e68ec21dca36d410b6bb586ddd41371ceb43953d
title: Create a Part Return Request Using the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_spr_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_spr_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7943eef322eba8ea86af18aa90ca9b0b222de97fd15cb84220a1aca3122e3b2
description: With the Salesforce Field Service mobile app, field service technicians can request the return of parts when they visit a customer location. They analyze the issue and quickly record information such as the distributor details and source and destination locations in a work order. If the technician is in an area with no internet access, this app seamlessly works offline as well, and syncs the data automatically when the internet is available.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Part Return Request Using the Field Service Mobile App

With the Salesforce Field Service mobile app, field service technicians can request the return of parts when they visit a customer location. They analyze the issue and quickly record information such as the distributor details and source and destination locations in a work order. If the technician is in an area with no internet access, this app seamlessly works offline as well, and syncs the data automatically when the internet is available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25612e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25612e59 ">To create a part return request:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25612e59 ">Manage Service Part Returns</td>
          </tr>
        </tbody>
      </table>

Before you create a part return request, associate a price book and products with the work order. Add the product to the standard price book, and then the new price book. The work order must be updated with information such as the contact details and source and destination locations. Associate the related work order line items with the work order. Then, associate the work order with the service appointment.

1. On the Salesforce Field Service mobile app, tap a service appointment.
    
    The associated work order is displayed.
2. Tap **Actions**, and then tap the **New Service Part Return** quick action button.
3. Enter the details, and tap **Next**.
    
    If you had selected an account in the work order, the account name is automatically populated.
4. To add the details of the part that’s returned, tap **Add Product**.
5. Select a product.
    
    You can select only a product that’s listed in the work order line item details.
6. Enter the quantity of the product that you want to return.
    
    The quantity can’t exceed the value specified in the work order line items.
7. If needed, select the reason for the return.
8. Save and submit the request.

The return order and return order line item for the work order are automatically created and added to the Details tab on the work order line item. The return order contains the account details, whereas the return order line item contains the product and quantity details.