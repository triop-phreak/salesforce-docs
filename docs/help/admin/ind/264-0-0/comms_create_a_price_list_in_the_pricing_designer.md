---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07a5790a0c18ed15ea222a71ba0a2b6d2d27820a1e7fe31535d6277e81a2097a
title: Create a Price List in the Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_price_list_in_the_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_price_list_in_the_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 493fd4836347c3756a26695db2f45096436500a33a220e3c4ea84fe4725b8aed
description: The price list entry defines the product price. When a product has more than one base price list entry in a price list, you can use a context rule to determine which price to apply to the product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Price List in the Pricing Designer

The price list entry defines the product price. When a product has more than one base price list entry in a price list, you can use a context rule to determine which price to apply to the product.

This information is for the Pricing Designer. For the Product Console, see [Create a Price List in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_price_list_in_the_product_console.htm&type=5&language=en_US).

A child price list inherits all the pricing from its parent price list. You can include exceptions to the parent price list in the child price list.

You can use multiple price lists. For example, you can separate wholesale pricing from retail pricing by creating a wholesale price list and a retail price list. You can apply a context rule to a price list so that an order for a wholesale account always uses the wholesale price list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Removing a price list does not delete its corresponding price book entry. This behavior is consistent in both the Product Console and the Product Designer.

To create a price list:

1. From the App Launcher, click **Pricing Designer**.
2. Click **Price Lists** from the navigation menu.
    
    ![Price Lists highlighted in the navigation menu for the Pricing Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_navmenu.png)
3. Click **New**.
4. Enter the following information in the **New Price List** dialog. Fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364035e107">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364035e113">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d364035e107 d364035e113 ">
                  <p style="margin-bottom:0;">General Properties</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Price List Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p style="margin-bottom:0;">Enter the name of the price list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p style="margin-bottom:0;">Enter a unique code that identifies the price list. As a best practice, use
                    uppercase and no spaces, for example,&nbsp;<kbd>PL-B2B</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p style="margin-bottom:0;">Enter the description of the price list, for
                    example,&nbsp;<kbd>Commercial/Business price list</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Parent Price List</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p style="margin-bottom:0;">Specify the price list to act as the parent to this price list. When you
                    designate a parent price list, this price list becomes a child of the parent
                    price list. A child price list inherits all the pricing from its parent price
                    list. You can include exceptions to the parent price list in the child price
                    list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p style="margin-bottom:0;">Indicate the status of the price list. If selected, you can use the price
                    list. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Price Book</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p style="margin-bottom:0;">Specify the price book with which this price list is associated. You can
                    associate multiple price lists with a single price book.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Sequence</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p style="margin-bottom:0;">Indicate the sequence of the price list in the list of price lists.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Currency Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p style="margin-bottom:0;">Set the currency code for the price list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Loyalty Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p style="margin-bottom:0;">Specify the loyalty indicator used for loyalty points, typically "PTS". For
                    more information, see&nbsp;Using Loyalty Pricing.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d364035e107 d364035e113 ">
                  <p style="margin-bottom:0;">Availability</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Effective From</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p>Specify the date and time the price list becomes available for use. </p>
                  <p>If you don't enter a date, the current date is set as the Effective Start
                    Date. This field must have a set date.</p>
                  <p style="margin-bottom:0;">When you choose the date, the system automatically populates the time with
                    the current time. If the price does not have a beginning effective date that
                    is current, you cannot use the price list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e107 ">
                  <p style="margin-bottom:0;">Effective Until</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364035e113 ">
                  <p>Specify the date and time the price list is no longer available for use. </p>
                  <p>The end date can be empty, or you can select a date. The <strong class="uicontrol">Effective
                      End Date</strong> must be greater than or equal to <strong class="uicontrol">Effective
                      Start Date</strong>.</p>
                  <p style="margin-bottom:0;">When you choose the date, the system adds the current time.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Save the changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_example.png)

Example Child price list overrides a parent price list: A telecom operator uses price list inheritance to manage regional pricing efficiently. The West Region Price List (Child) is linked to a standard price list (Parent). This means that it automatically inherits all global corporate rates without copying them manually. When a customer shops in the West Region, the system resolves the price by checking the child list first. If a specific regional exception exists—such as "Premium Broadband" priced at $39 instead of the standard $59—the Tightest Match logic prioritizes the child's entry. For all other products, the system stays the same as the parent price. This implementation pushes corporate changes to the regions while maintaining local flexibility and supporting specialized regional bundles.