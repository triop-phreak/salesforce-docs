---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aef038fc06fcdd25b7dd2de40d146d2e284a9bffd4b8bfcb5edc3b4a47648a58
title: Select Member Benefits Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_benefits_select.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_benefits_select.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd03c2c401cff17972652f964dfc23c8289552f7b0ec28d8fd9a30818a883e13
description: The Select Member Benefits widget template can be used to let members select benefits from the ones available to them. Loyalty program managers can decide the benefits to be made available on the widget, for selection by the members.
products:
  - Loyalty Management
release: "264"
---
# Select Member Benefits Widget Template

The Select Member Benefits widget template can be used to let members select benefits from the ones available to them. Loyalty program managers can decide the benefits to be made available on the widget, for selection by the members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Prerequisite to Display Benefits on the Widget

To make a benefit available for members to select on the widget, select the Benefit Selection Allowed checkbox on the benefit’s record.

## Widget Content

The Select Member Benefits widget has the default state and the error state. You can customize both states.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68699e83">State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68699e86">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68699e89">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d68699e83 ">Default</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d68699e86 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d68699e89 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d68699e86 ">Body (1)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d68699e89 ">Consists of a header and the names and icons of the benefits that are available
              for members to select. The header that a member sees when they select their benefits
              is different to what they see when they’re viewing their benefits after they’ve
              selected the benefits. You can customize both header texts.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d68699e86 ">Footer (2)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d68699e89 ">Consists of a button that members use to confirm their benefit selection. The
              footer also shows an error message when Salesforce can’t save the benefits selected
              by the members. You can change the button label and the error message.</td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d68699e83 ">Error</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d68699e86 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d68699e89 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d68699e86 ">Message</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d68699e89 ">Consists of the message that is shown to the members when the widget can’t show
              any data to the members. You can change the text in the message.</td>

          </tr>
        </tbody>
      </table>

![Select Member Benefits widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/widgets_benefits_select.png)

In Loyalty Widget Designer, you can decide the members who can view the widget. You can show the widget to:

- All members
- Members who belong to the tiers that you specify
- Members whose points balance for the currency that you specify is not less than the value that you specify

## Example for Customizing the Widget in Widget Designer

The loyalty program manager of a company wants to restrict the number of benefits that members can select to three. The program manager also wants to change the button label and to ask members to contact customer support if members can’t confirm their selection.

The program manager switches to the default state of the widget and selects the Body section. In the widget properties, the manager expands Message Text and changes the selected benefit view header text to ‘Select Up To {numberOfBenefitsToSelect} Benefits.’ Then, the program manager selects the Footer section and expands Call to Action. The program manager changes the button label to ‘Submit Your Selection.’ Then, the program manager expands Error Message and updates the message to show the details of how to contact customer support.

## Example for Customizing the Widget in FlexCard Designer

The loyalty program manager of a company wants to inform members that they can select up to five badges. The manager also wants to change the label of the button that members click to confirm their selection.

The program manager expands the default state and s the default state select benefits title. The program manager changes the title to ‘Select Up To {numberOfBenefitsToSelect} Benefits.’ Then, the program manager selects the button and changes the text to ‘Confirm Selection’ on the Properties tab.

## Preview the Widget

After customizing the widget, the program manager previews the widget. In preview, here are the values that the program manager provides, to view how members select their benefits.

- Program Name—Enter the name of the loyalty program that the widget is previewed for.
- Membership Number—Enter the membership number of the member that the widget is previewed for.
- MemberBenefitSourceType—Specify the source of the benefits. Valid values are:
    - Manual
    - LoyaltyTierProcessing
- NumberOfBenefitsToSelect—Enter 3 to restrict the number of benefits that the members can select to three.
- Member Benefit Start Date—Enter the date from which the benefits are assigned, in YYYY-MM-DD format. For example, 2026-01-01.
- Member Benefit End Date—Enter the date until which the benefits are assigned, in the YYYY-MM-DD format. For example, 2026-12-31.

## Process After Members Select Their Benefits

A Member Benefit record is created for each benefit that a member selects. On the Member Benefit record, the benefit that the member has selected and the loyalty program member are associated. The start date and the end date of the benefits that are specified during the widget’s deployment are also added on the Member Benefit record.

#### See Also

- [_Salesforce Help_: Apex Class for the Select Member Benefits Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_benefit_select.htm&release=264.0.0&type=5 "Customize the Select Member Benefits widget template by adding to the widget, components, and data that aren’t available by default. For example, add the Description field below the benefit name to show members the details of each benefit.")