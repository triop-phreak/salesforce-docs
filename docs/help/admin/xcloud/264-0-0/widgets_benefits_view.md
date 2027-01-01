---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd5199955d96665cd25f5d11bbbb6473a6636eaf452cee22a336b98a92d2706a
title: View Member Benefits Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_benefits_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_benefits_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6db1fd292e7bffe3bc10937cad22056c8bc81ffe9a0801412a77545bf222f021
description: The View Member Benefits widget template lets members view the tier benefits and personalized benefits that have been assigned to them. The widget displays benefits alphabetically based on the name of the benefit.
products:
  - Loyalty Management
release: "264"
---
# View Member Benefits Widget Template

The View Member Benefits widget template lets members view the tier benefits and personalized benefits that have been assigned to them. The widget displays benefits alphabetically based on the name of the benefit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Widget Content

The View Member Benefits widget has the default state and the error state. You can customize both states.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51653e74">State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51653e77">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51653e80">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d51653e74 ">Default</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d51653e77 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d51653e80 ">Consists of the widget’s background. You can add a color or image for the background
              and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d51653e77 ">Header (1)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d51653e80 ">Consists of a banner, the name of the loyalty program, and a message. You can change
              the banner, the message text, and the padding. You can also remove the merge field that
              contains the program name.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d51653e77 ">Body (2)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d51653e80 ">Consists of tiles that show the names and the images of the benefits assigned to the
              members. You can change the padding of the section.</td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51653e74 ">Error</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d51653e77 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d51653e80 ">Consists of the widget’s background. You can add a color or image for the background
              and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d51653e77 ">Message</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d51653e80 ">Consists of the message that is shown to the members when the widget can’t show any
              data to the members. You can change the text in the message.</td>

          </tr>
        </tbody>
      </table>

![View Member Benefits widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/widgets_benefit_view.png)

In Loyalty Widget Designer, you can also decide the members who can view the widget. You can show the widget to:

- All members
- Members who belong to the tiers that you specify
- Members whose points balance for the currency that you specify isn’t less than the value that you specify

## Example for Customizing the Widget in Widget Designer

The loyalty program manager of a company wants to add the company’s banner in the widget header and update the text in the header. The program manager also wants to change the error message that’s shown in the error state.

The program manager switches to the default state of the widget and selects the Header section. In the widget properties, the manager expands Background and adds the URL of the company’s banner. Then, the program manager expands Message Text. Before the merge field containing the loyalty program name, the program manager adds this text: ‘You’re a valued member of {programName}.’ And the program manager replaces ‘My Benefits’ with ‘Make the most of these amazing benefits.’

The program manager then switches to the error state and selects the Message section. The manager expands Message Text and updates the messages that appear in the error state.

## Example for Customizing the Widget in FlexCard Designer

The loyalty program manager of a company wants to change the title of the widget and change the background of the benefit icons.

The program manager expands the default state and selects the header. On the Properties tab, the program manager changes the text to ‘My Program Benefits.’ Then the manager opens the child card and selects the image component for benefits. In the Background Image URL field in the Appearance section on the Style tab, the manager adds the URL of an image.

## Preview the Widget

After customizing the widget, the program manager previews the widget. In preview, here are the values that the program manager provides, to view how members view their benefits.

- Program Name—Enters the name of the loyalty program that the widget is previewed for.
- Membership Number—Enters the membership number of the member that the widget is previewed for.
- Number of Benefits to Display—Enters 5 to view five assigned benefits of the member. This parameter is optional.
- View All Link—Enters the URL of the page that lists all assigned benefits of the member. This parameter is optional.

#### See Also

- [_Salesforce Help_: Apex Class for the View Member Benefits Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_benefit_view.htm&release=264.0.0&type=5 "Customize the View Member Benefits widget template by adding to the widget, components, and data that aren’t available by default. For example, add benefits and make benefits that have expired in the last month unavailable.")