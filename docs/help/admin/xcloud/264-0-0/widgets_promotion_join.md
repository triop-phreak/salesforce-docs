---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89d3c29d150a60752d4d9fb8ffae5f1b1c29e4461d493ae526d0b3ca9467e169
title: Join Promotion Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_promotion_join.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_promotion_join.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f548682de917c29c9847f2bdd6b416605c93e296e37a3acbab4b1108f55f05d
description: The Join Promotion widget template lets members join a promotion. Loyalty program managers can choose the promotion that is shown on the widget.
products:
  - Loyalty Management
release: "264"
---
# Join Promotion Widget Template

The Join Promotion widget template lets members join a promotion. Loyalty program managers can choose the promotion that is shown on the widget.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Prerequisite for the Join Promotion Widget Template

To enable members to enroll in a promotion, select the Enrollment Required checkbox on the promotion record, and add the enrollment period of the promotion. If a promotion that doesn’t require enrollment is shown on the widget, the widget automatically hides the Join button on the widget’s footer.

## Widget Content

The Join Promotion widget has the not enrolled, enrolled, and error states. You can customize all states.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32012e83">State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32012e86">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32012e89">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d32012e83 ">Not Enrolled</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e86 ">Background (1)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e89 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e86 ">Body (2)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e89 ">Consists of a message with the name and description of the promotion. You can
              customize the message and the padding of the section.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e86 ">Footer (3)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e89 ">Consists of a button for members to join the promotion. The footer also shows
              the expiration date of the promotion. You can change the button label and the error
              message.</td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d32012e83 ">Enrolled</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e86 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e89 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e86 ">Body</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e89 ">Consists of the message that the member is enrolled in the promotion. You can
              customize the message and the padding of the section.</td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d32012e83 ">Error</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e86 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e89 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e86 ">Message</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d32012e89 ">Consists of the message that is shown to the members when the widget can’t show
              any data to the members. You can modify the text in the message.</td>

          </tr>
        </tbody>
      </table>

![Join Promotion widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/widgets_promotion_join.png)

In Loyalty Widget Designer, you can decide the members who can view the widget. You can show the widget to:

- All members
- Members who belong to the tiers that you specify
- Members whose points balance for the currency that you specify isn’t less than the value that you specify

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip When you publish the widget on an external website or Experience Cloud site, the widget isn’t automatically displayed to members who don’t belong to the Data Cloud segment associated with the promotion.

## Example for Customizing the Widget in Widget Designer

The loyalty program manager of a company wants to change the background of the widget and customize the messages that appears in the not enrolled state and the enrolled state.

The program manager switches to the not enrolled state of the widget and selects the Background section. In the widget properties, the manager expands Background and adds the URL that consists of the promotion’s marketing image. Then, the program manager selects the Body section and expands Promotion Details. The program manager changes the text to ‘Join the {promotionDetails.promotionName} promotion and get 100 points extra when you shop with us!’

Next, the program manager switches to the enrolled state and selects the Body section. The program manager expands Promotion Details Text and changes the text to ‘Go ahead and shop with us for 100 extra points.’

## Example for Customizing the Widget in FlexCard Designer

The loyalty program manager of a company wants to change the title of the widget and to change the message that’s shown when members join a promotion.

The program manager expands the not enrolled state and selects the title. The program manager changes the title to ‘Join the {promotionDetails.promotionName} promotion and get $10 off on your next purchase’. Then, the program manager selects the not enrolled state joined button title and changes the text to ‘You’re all set to earn a $10 voucher.’

## Preview the Widget

After customizing the widget, the program manager previews the widget. In preview, here are the values that the program manager provides, to view how members can join a promotion.

- Promotion Name—Enters the name of the promotion that the widget is previewed for.
- Membership Number—Enters the membership number of the member that the widget is previewed for.
- Days Until Promotion Expiration—Enters 10 to ensure that members are notified, starting ten days before the expiration date, that the promotion is about to expire.
- Program Name—Enters the name of the loyalty program that the widget is previewed for.

## Process After Members Join the Promotion

When a member joins the promotion, a Loyalty Program Member Promotion record is created. The record is related with the member and the promotion. On the record, the member’s enrollment for the promotion is marked as active.

#### See Also

- [_Salesforce Help_: Apex Class for the Join Promotion Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_promotion_join.htm&release=264.0.0&type=5 "Customize the Join Promotion widget template by adding to the widget, components, and data that aren’t available by default. For example, add a merge field for a custom Promotion field.")