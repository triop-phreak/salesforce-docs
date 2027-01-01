---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d69dff90476febcdd00472a3eb6f403fe4b72cf6c451de8c59a3fea9dfa6147
title: View Member Profile Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_member_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_member_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b867e86477c4692d7dbb231b04f7bf5c1cdb13ad2ab1ffab3ffb7f6744986bf
description: The View Member Profile widget template lets members view their current points balance, their current tier, and their membership number. The widget also consists of a logo that you can replace with your company logo or your loyalty program’s logo.
products:
  - Loyalty Management
release: "264"
---
# View Member Profile Widget Template

The View Member Profile widget template lets members view their current points balance, their current tier, and their membership number. The widget also consists of a logo that you can replace with your company logo or your loyalty program’s logo.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Widget Content

The View Member Profile widget has the default state and the error state. You can customize both states.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70594e74">State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70594e77">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70594e80">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d70594e74 ">Default</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d70594e77 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d70594e80 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d70594e77 ">Header (1)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d70594e80 ">Consists of a background, a pill containing the member’s current tier name,
              their full name, membership number, and logo. You can customize the background, the
              padding of the header, the text, and logo in the header. You can also remove any
              text that you don’t need.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d70594e77 ">Body (2)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d70594e80 ">Consists of the names of two currencies and the member’s current point balance
              for both currencies. You can remove the details of either currency or both
              currencies and add the details relevant for the members of your loyalty
              program.</td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d70594e74 ">Error</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d70594e77 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d70594e80 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d70594e77 ">Message</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d70594e80 ">Consists of the message that is shown to the members when the widget can’t show
              any data to the members. You can modify the text for the message.</td>

          </tr>
        </tbody>
      </table>

![View Member Profile widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/widgets_member_profile.png)

In Loyalty Widget Designer, you can also decide the members who can view the widget. You can show the widget to:

- All members
- Members who belong to the tiers that you specify
- Members whose points balance for the currency that you specify isn’t less than the value that you specify

## Example for Customizing the Widget in Widget Designer

The loyalty program manager of a company wants to show just the first name of the members and their current points balance in the widget. And the program manager also wants to add the company’s logo and replace the member’s current tier information with the name of the loyalty program. Finally, the message that’s shown in the error state has to be changed.

The program manager switches to the default state of the widget and selects the Header section. In the widget properties, the manager expands Message Text and replaces the merge field for the member’s tier information with the name of the loyalty program. Next, the program manager removes the merge field that contains the member’s last name from Member Name. The program manager then expands Icon and adds the URL to the company’s logo in Background Image URL. Then, the program manager selects the body section, expands Second Currency, and removes the merge fields in Second Currency Name and Second Currency Value.

The program manager then switches to the error state and selects the Message section. The manager expands Message Text and updates the messages that appeared in the error state.

## Example for Customizing the Widget in FlexCard Designer

The loyalty program manager of a company wants to show the members’ points balance for only one currency and change the error message for the default state.

The program manager selects default state currency name two and default state currency two value components and deletes them. Then, the program manager expands the error state and selects the error state message and changes the message.

## Preview Widget

After customizing the widget, the program manager previews the widget. In preview, here are the values that the program manager provides to a member’s profile.

- Program Name—Enters the name of the loyalty program that the widget is previewed for.
- Membership Number—Enters the membership number of the member that the widget is previewed for.
- Tier Group—Enters the name of the tier group that the member belongs to. This parameter is required and needs a value for preview. If you replace the current tier merge field with another value, the value appears in place of the member’s current tier name in preview.
- Member Currency One—Adds the name of the Loyalty Member Currency for which the member’s points balance is previewed.
- Member Currency Two—Leaves this parameter empty because the program manager removed the second currency from the widget.

#### See Also

- [_Salesforce Help_: Apex Class for the View Member Profile Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_member_profile.htm&release=264.0.0&type=5 "Customize the View Member Profile widget template by adding to the widget, components, and data that aren’t available by default. For example, add an icon that shows the member’s profile picture on the widget.")