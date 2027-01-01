---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7282ab228b137d525eeafe33497c91eecf46625db6e0dd8fc603852d954bb3a
title: View Cumulative Promotion Progress Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_promotion_cumulative.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_promotion_cumulative.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50ab3c30367fad89983534ab4916929b5429fa3c8182461663e8f57490dc3c65
description: The View Cumulative Promotion Progress lets members view their progress towards achieving the target of an engagement attribute. The widget also contains a button that redirects members to your shopping site.
products:
  - Loyalty Management
release: "264"
---
# View Cumulative Promotion Progress Widget Template

The View Cumulative Promotion Progress lets members view their progress towards achieving the target of an engagement attribute. The widget also contains a button that redirects members to your shopping site.

## Prerequisite to Display Benefits on the Widget

To enable members to view their progress towards achieving an engagement attribute target, ensure that there’s a Loyalty Program Member Attribute Value record that associates the member with the engagement attribute.

## Widget Content

The View Cumulative Promotion Progress widget has the default state and the error state. You can customize both states.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50516e55">State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50516e58">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50516e61">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d50516e55 ">Default</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e58 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e61 ">Consists of the widget’s background. You can add a color or image for the background
              and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e58 ">Header (1)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e61 ">Consists of a banner and a message that informs the members of the amount that they
              have to spend to achieve the engagement attribute’s target. You can change the banner and
              the message.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e58 ">Body (2)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e61 ">Consists of a progress bar that indicates a member’s progress towards the engagement
              attribute’s target value. The section also shows the member’s current spend, target spend,
              and the difference between the current spend and the target spend. You can customize the
              text that shows the details of the engagement attribute’s usage and the padding of the
              section.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e58 ">Footer (3)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e61 ">Consists of a button that members use to redirect members to your shopping site. You
              can customize the label of the button.</td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d50516e55 ">Error</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e58 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e61 ">Consists of the widget’s background. You can add a color or image for the background
              and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e58 ">Message</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d50516e61 ">Consists of the message that is shown to the members when the widget can’t show any
              data to the members. You can modify the text in the message.</td>

          </tr>
        </tbody>
      </table>

![View Cumulative Promotion Progress widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/widgets_promotion_cumulative.png)

In Loyalty Widget Designer, you can decide the members who can view the widget. You can show the widget to:

- All members
- Members who belong to the tiers that you specify
- Members whose points balance for the currency that you specify is not less than the value that you specify

## Example for Customizing the Widget in Widget Designer

The loyalty program manager of an airline wants to customize the widget to ensure that the text in the widget is in line with the terminology used by the company.

The program manager switches to the default state and selects the Header section. In the widget properties, the manager expands Message Text and changes the text to ‘Buy {CumulativePromotionResponse.targetValue} tickets to get free lounge access for the next 3 months.’ Then, the program manager selects the Body section and makes these changes.

 
| Default Message | Updated Message |
| --- | --- |
| Spend {CumulativePromotionResponse.differenceValue} more to get a reward | Buy {CumulativePromotionResponse.targetValue} international tickets to get free lounge access at any airport for the next 3 months. |
| Current Spend: {CumulativePromotionResponse.currentValue} | Tickets purchased until today: {CumulativePromotionResponse.currentValue} |
| Reward Spend: {CumulativePromotionResponse.targetValue} | Number of tickets for free lounge access: {CumulativePromotionResponse.targetValue} |

## Example for Customizing the Widget in FlexCard Designer

The loyalty program manager of a company wants to change the color of the header and delete the button that redirects members to the company’s shopping site.

The program manager expands the default state. Then, the program manager selects the default state header and changes its color to green in the Appearance section on the Style tab. Next, the program manager clicks the default state header title and changes its color to green in the Appearance section on the Style tab. Finally, the program manager clicks the default state button title and deletes it.

## Preview the Widget

After customizing the widget, the program manager previews the widget. In preview, here are the values that the program manager provides to a member’s engagement attribute progress.

- Program Name—Enters the name of the loyalty program that the widget is previewed for.
- Url—Enters the URL of the company’s shopping site.
- Promotion Name—Enters the name of a promotion for that checks whether the member is eligible to view the widget.
- Attribute Name—Enters the name of the engagement attribute that the widget is previewed for.
- MembershipNumber—Enters the membership number of the member that the widget is previewed for.
- Threshold—Enters 0 to ensure that members always view the widget irrespective of their progress towards achieving the engagement attribute target. If you enter 50, it means that members only view the widget when they’ve achieved 50% of the engagement attribute target.

#### See Also

- [_Salesforce Help_: Apex Class for the View Cumulative Promotion Progress Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_promotion_cumulative.htm&release=264.0.0&type=5 "Customize the View Cumulative Promotion Progress widget template by adding to the widget, components, and data that aren’t available by default. For example, replace the progress bar with a progress indicator of your choice.")