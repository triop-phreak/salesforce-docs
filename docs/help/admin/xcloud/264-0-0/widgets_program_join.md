---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33711efe1000d1273e29763de032ea2380f1b5baa9d2dc3c1adc286552ccb416
title: Join Loyalty Program Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_program_join.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_program_join.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d17fa298a5bc5f8c3c9446e53b23fcb233ac7172e438cca04e28374fdaa11361
description: The Join Loyalty Program widget template lets your customers join your loyalty program. Customers can fill up a simple form within the widget and join your loyalty program.
products:
  - Loyalty Management
release: "264"
---
# Join Loyalty Program Widget Template

The Join Loyalty Program widget template lets your customers join your loyalty program. Customers can fill up a simple form within the widget and join your loyalty program.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22586e74">State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22586e77">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22586e80">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d22586e74 ">Default</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e77 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e80 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e77 ">Header (1)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e80 ">Consists of a banner and a logo. You can change the banner, the logo, and the
              padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e77 ">Body (2)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e80 ">Consists of the loyalty program’s name and description. The body also contains
              a form where members fill in their first name, last name, mobile number, and email
              address. A checkbox is also available after the form for the members to accept the
              terms and conditions of the loyalty program. You can choose to remove the merge
              field for the program’s name and description with static text.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e77 ">Footer (3)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e80 ">Consists of a button that customers use after they fill the form to join the
              loyalty program and a message that appears when a member is enrolled in the loyalty
              program. The footer also consists of a button that appears when a customer is
              already a member of the loyalty program.</td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d22586e74 ">Error</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e77 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e80 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e77 ">Message</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d22586e80 ">Consists of the message that is shown to the members when the widget can’t show
              any data to the members. You can change the text in the message.</td>

          </tr>
        </tbody>
      </table>

![View Member Profile widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/widgets_program_join.png)

## Example for Customizing the Widget in Widget Designer

The loyalty program manager of a company wants to remove the description of the loyalty program from the widget and show the loyalty program’s logo along with the company’s banner in the header. The program manager also wants to change the label of the button that members see on the widget.

The program manager switches to the default state of the widget and selects the Header section. In the widget properties, the manager expands Background and adds the URL of the company’s banner. Then, the program manager expands Icon and adds the URL of the loyalty program’s logo. Next, the program manager selects the footer and expands Join Button. The program manager changes the label of the button from ‘Join’ to ‘Sign Up’. Finally, the program manager expands Joined Button and replaces ‘Join’ with ‘You’ve already signed up’.

## Example for Customizing the Widget in FlexCard Designer

The loyalty program manager of a company wants to change the message that customers see when they join the loyalty program and to remove the program description from the widget. The program manager also wants to change the color of the button that customers use to join the loyalty program.

The program manager expands the default state. Then, the program manager selects the default state confirm message text and the default state program description components, and deletes them. Next, the program manager selects the default state button and the default state button title components and changes the background color from the appearance section on the Style tab.

## Preview the Widget

After customizing the widget, the program manager previews the widget. In preview, here are the values that the program manager provides to view how customers join the loyalty program.

- Program Name—Enters the name of the loyalty program that the widget is previewed for.
- Membership Number—Enters the membership number of the member that the widget is previewed for.
- Terms and Conditions URL—Enters the URL of the page that consists of the terms and conditions of the loyalty program. This parameter is optional.

## Process After Customers Join the Loyalty Program

After a customer joins your loyalty program, a Loyalty Program Member record is created for the customer. The customer’s Loyalty Program Member record is related with the Contact record and the Loyalty Program record.

#### See Also

- [_Salesforce Help_: Apex Class for the Join Loyalty Program Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_program_join_widget.htm&release=264.0.0&type=5 "Customize the Join Loyalty Program widget template by adding to the widget, components, and data that aren’t available by default. For example, add a button that redirects members to your shopping site after they’ve joined the loyalty program.")