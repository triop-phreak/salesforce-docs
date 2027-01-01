---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 607be942233ee3bff5883d3f0088ba60a57585aa202f7ca599bd46785839bf04
title: Customize Page Layouts for Product Service Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5aa35d3287e038a3380fc35dd5decb26d54edf22977cc85256c2d71345058e4d
description: Help service managers and agents capture key information, review critical details, and perform relevant actions for product service campaigns. Configure page layouts to help service managers and agents create product service campaign items from actionable lists and quickly generate work orders for product service campaign items. Add the required fields, buttons, and related lists to page layouts for the Product Service Campaign, Product Service Campaign Item, and Work Order objects.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize Page Layouts for Product Service Campaign

Help service managers and agents capture key information, review critical details, and perform relevant actions for product service campaigns. Configure page layouts to help service managers and agents create product service campaign items from actionable lists and quickly generate work orders for product service campaign items. Add the required fields, buttons, and related lists to page layouts for the Product Service Campaign, Product Service Campaign Item, and Work Order objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19286e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19286e70 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19286e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. If needed, add the Add to Service Campaign button to a page layout for the Actionable List object.
    1. From the object management settings for Actionable Lists, go to Page Layouts.
    2. Click an Actionable List page layout.
    3. Drag the Add to Service Campaign button from the palette to the Actionable List Detail section of the page.
    4. Save your changes.
2. To help service managers generate work orders for selected product service campaign items, customize the Product Service Campaign record page in the Lightning App Builder.
    1. On a product service campaign record page, click **Setup**, and then click **Edit Page**.
    2. Click the related list component for the Product Service Campaign related list.
    3. On the properties pane for the component, for Related List Type, select **Enhanced List**.
    4. Select **Show list view action bar**.
    5. Save and activate the page.
3. Add the relevant fields, related lists, and actions to a page layout for the Product Service Campaign object.
    1. From the object management settings for Product Service Campaigns, go to Page Layouts.
    2. Click a Product Service Campaign page layout.
    3. Drag these fields from the palette to the Product Service Campaign Detail section of the page: Product Service Campaign Name, Status, Priority, Product, Description, Type, Work Type, Start Date, End Date, and Actionable List.
    4. Drag the Create Work Orders for All Items button from the palette to the Product Service Campaign Detail section of the page.
    5. Drag these related lists from the palette to the Related Lists section of the page: Product Service Campaign Items, Work Orders, and Return Orders.
    6. Edit the properties of the Product Service Campaign Items related list.
    7. Expand the Columns section, and move these fields from the Available Fields list to the Selected Fields list: Product Service Campaign Item Number, Asset, Product, Vehicle, Status, Actionable List Member, and Generated Target Record Type.
    8. Expand the Buttons section, and select these standard buttons to be displayed on the related list: New and Create Work Orders for Selected Items.
    9. Click **OK**.
    10. Save your changes.
4. Add the relevant fields to a page layout for the Product Service Campaign Item object.
    1. From the object management settings for Product Service Campaign Items, go to Page Layouts.
    2. Click a Product Service Campaign Item page layout.
    3. Drag these fields from the palette to the Product Service Campaign Item Detail section of the page: Product Service Campaign Item Number, Status, Product Service Campaign, Product, Asset, Vehicle, Actionable List Member, and Generated Target Record Type.
    4. Save your changes.
5. Add the relevant fields and related lists to a page layout for the Work Order object.
    1. From the object management settings for Work Orders, go to Page Layouts.
    2. Click a Work Order page layout.
    3. Drag these fields from the palette to the Work Order Detail section of the page: Work Order Number, Status, Subject, Generation Source, Product Service Campaign, Product Service Campaign Item, Work Type, Parent Work Order, Account, Case, Priority, Contact, Owner, Asset, Price Book, and Description.
    4. Drag these related lists from the palette to the Related Lists section of the page: Work Order Line Items, Child Work Orders, and Work Types.
    5. Save your changes.

#### See Also

- [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US)
- [Customize Standard and Custom Buttons on Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customizing_detail_page_buttons.htm&type=5&language=en_US)
- [Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&type=5&language=en_US)