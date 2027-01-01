---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f555eda1bf7636063e54fe1e2c1ecf74486a681398ee826759d86ff7c431aae
title: View Transaction History Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_transaction_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_transaction_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 778636e7841a4ef09b220e6606640fab66d3bcfa65b55c288e90a35d8ecd7731
description: The View Transaction History widget shows members the most recent transactions. The widget provides the flexibility to show members a set of transactions in the compact view. Members can expand the widget to view more of their recent transactions.
products:
  - Loyalty Management
release: "264"
---
# View Transaction History Widget Template

The View Transaction History widget shows members the most recent transactions. The widget provides the flexibility to show members a set of transactions in the compact view. Members can expand the widget to view more of their recent transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Widget Content

The View Transaction History widget has the default state and the error state. You can customize both states.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33752e74">State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33752e77">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33752e80">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d33752e74 ">Default</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d33752e77 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d33752e80 ">Consists of the widget’s background. Add a color or image for the background
              and change its height, and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d33752e77 ">Header (1)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d33752e80 ">Consists of a banner, the program name, and a header text. Customize the
              background, the padding of the header, and the header text and replace the merge
              field that provides the program name.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d33752e77 ">Body (2)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d33752e80 ">Consists of the transaction details of members and a button for the members to
              view more transactions. The section shows a message to the members who haven’t made
              a transaction yet. Change the text of the button and change the padding and text of
              the message that’s shown to members with no transactions.</td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d33752e74 ">Error</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d33752e77 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d33752e80 "> The widget’s background. You can add a color or image for the background,
              change its height, and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d33752e77 ">Message</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d33752e80 ">. The message that is shown to the members when the widget can’t show any data
              to the members. You can change the text in the message.</td>

          </tr>
        </tbody>
      </table>

![View Transaction History widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/widgets_transaction_history.png)

In Loyalty Widget Designer, decide the members who can view the widget. You can show the widget to:

- All members
- Members who belong to the tiers that you specify
- Members whose points balance for a currency that you specify is equal to or above a value that you specify

## Example for Customizing the Widget in Widget Designer

The loyalty program manager of a company wants to change the banner color and the header text of the widget. In the body of the widget, the program manager wants to change the label of a button. Finally, the message that’s shown in the error state has to be changed.

The program manager switches to the default state of the widget and selects the Header section. In the widget properties, the manager expands Background and changes the color from blue to purple. The manager then expands Message Text and changes the header text from ‘Transaction History’ to ‘Your Recent Transactions’.

The program manager then switches to the error state and selects the Message section. The manager expands Message Text, and updates the messages that appeared in the error state.

## Example for Customizing the Widget in FlexCard Designer

The loyalty program manager of a company wants to change the header text of the widget and the color of the text that shows the points.

The program manager expands the default state of the widget, and selects the header. On the Properties tab, the program manager changes the text to ‘My Recent Transactions’. The program manager selects the body of the widget, and opens the child card. The program manager has already cloned the child card, and selects each component that shows the points and the currency details of the transactions and changes the color to blue.

## Preview the Widget

After customizing the widget, the program manager previews the widget. To preview the widget, here are the values that the program manager provides to view the recent transactions of a member.

- Program Name—Enters the name of the loyalty program that the widget is previewed for.
- Membership Number—Enters the membership number of the member that the widget is previewed for.
- First Currency—Enters the name of the currency for which members can view their change in points for each transaction.
- Second Currency—Enters the name of another currency for which members can view their change in points for each transaction. This parameter is optional.
- View Mode—Enters Compact to view the widget in the compact view. The other valid option is Full.
- Compact Mode Limit—Enters 5 to view the member’s five most recent transactions. From 5 through 10 transactions can be viewed in the compact view.
- Full Mode Limit—Enters 10 to view the member’s ten most recent transactions. From 11 through 300 transactions can be viewed in the full view.
    
    In preview, the program manager can click the button on the widget to switch from the compact view to the full view.

#### See Also

- [_Salesforce Help_: Apex Class for the View Transaction Journal History Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_transaction_history.htm&release=264.0.0&type=5 "Customize the View Transaction History widget template by adding to the widget, components, and data that aren’t available by default. For example, add a component that can be used by members to download their transaction receipts.")