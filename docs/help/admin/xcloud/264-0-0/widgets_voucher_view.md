---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab94d6c4ab0f367dc8a889cdc75af421977cd3bb401cb5318199b81bb17ac2b8
title: View Active Vouchers Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_voucher_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_voucher_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c6b3749535fb3fcbbd053c96527e8959a2a2c3a59357b838ba5b2a1c5b9a3d9
description: The View Active Vouchers widget template lets members see the vouchers that they can redeem. Members can also view the name, description, expiration date, and code of their redeemable voucher. The widget also enables members to copy the code of the widget. The widget doesn’t show expired vouchers and the vouchers that members have already redeemed. The widget displays vouchers based on their expiration date, with the voucher with the nearest expiration date listed first.
products:
  - Loyalty Management
release: "264"
---
# View Active Vouchers Widget Template

The View Active Vouchers widget template lets members see the vouchers that they can redeem. Members can also view the name, description, expiration date, and code of their redeemable voucher. The widget also enables members to copy the code of the widget. The widget doesn’t show expired vouchers and the vouchers that members have already redeemed. The widget displays vouchers based on their expiration date, with the voucher with the nearest expiration date listed first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Widget Content

The View Active Vouchers widget has the default state and the error state. You can customize both states.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71576e74">State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71576e77">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71576e80">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d71576e74 ">Default</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d71576e77 ">Background (1)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d71576e80 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d71576e77 ">Body (2)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d71576e80 ">Consists of a header and cards that contain the details of each voucher that
              members can redeem. Each voucher card contains the name, description, code, and
              expiration date of the voucher. You can change the header and the background of the
              cards that contain the voucher details.</td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d71576e74 ">Error</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d71576e77 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d71576e80 ">Consists of the widget’s background. You can add a color or image for the
              background and change its height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d71576e77 ">Message</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d71576e80 ">Consists of the message that is shown to the members when the widget can’t show
              any data to the members. You can change the text in the message.</td>

          </tr>
        </tbody>
      </table>

![View Active Vouchers widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/widgets_voucher_view.png)

In Loyalty Widget Designer, you can decide the members who can view the widget. You can show the widget to:

- All members
- Members who belong to the tiers that you specify
- Members whose points balance for the currency that you specify isn’t less than the value that you specify

## Example for Customizing the Widget in Widget Designer

The loyalty program manager of a company wants to change the header of the widget and add a background color for each voucher card.

The program manager switches to the default state of the widget and selects the Body section. In the widget properties, the manager expands Message Text and changes the header from ‘Your Vouchers’ to ‘My Vouchers’. Then, the program manager expands Icon Background and changes the background color of the voucher cards to blue.

## Example for Customizing Widget in FlexCard Designer

The loyalty program manager of a company wants to change the title of the widget and change the message that’s shown when members copy voucher codes.

The program manager expands the default state and selects the default state voucher title. The program manager changes the title to ‘My Vouchers’ on the Properties tab. Then, the manager opens the child card and changes the message in the default state copy message components to ‘Code copied’.

## Preview the Widget

After customizing the widget, the program manager previews the widget. In preview, here are the values that the program manager provides to view how members are shown their vouchers.

- Program Name—Enters the name of the loyalty program that the widget is previewed for.
- Membership Number—Enters the membership number of the member that the widget is previewed for.
- Number of Vouchers to Display—Enters 5 to view five vouchers of the member. This parameter is optional.
- View All Link—Enters the URL of the page that lists all redeemable vouchers of the member. The link to view all vouchers appears next to the header. This parameter is optional.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important Before you embed the View Active Vouchers widget on an Experience Cloud site, ensure that you create a sharing rule that allows members to view their vouchers in the Experience Cloud site.

#### See Also

- [_Salesforce Help_: Apex Class for the View Active Vouchers Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_vouchers_view.htm&release=264.0.0&type=5 "Customize the View Active Vouchers widget template by adding to the widget, components, and data that aren’t available by default. For example, add icons for each voucher.")