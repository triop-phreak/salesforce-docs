---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22f31b921437e0e9ef16bd3415173ff08c37b7f24822ee1e764454a8451fd79e
title: Remind About Expiring Points Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_expiring_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_expiring_points.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8011ac16b68de5162a9c33df9bd40b7e7a4d10c2b6a64b807c16c03bfc775b1a
description: The Remind About Expiring Points widget template lets members view the number of points about to expire and the date that the points are set to expire on. The widget shows members the points set to expire for their non-qualifying currency. If a loyalty program has two non-qualifying currencies, then the expiring points of the primary currency are shown.
products:
  - Loyalty Management
release: "264"
---
# Remind About Expiring Points Widget Template

The Remind About Expiring Points widget template lets members view the number of points about to expire and the date that the points are set to expire on. The widget shows members the points set to expire for their non-qualifying currency. If a loyalty program has two non-qualifying currencies, then the expiring points of the primary currency are shown.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

The Remind About Expiring Points widget template displays points about to expire for fixed-model non-qualifying points. The widget gets information about the points that are set to expire from the Loyalty Aggregated Point Expiration Ledger object. If you want to use the Remind About Expiring Points widget template, you turn on the setting to consolidate member points for expiration. Also, ensure that you use the Aggregate Fixed Non-Qualifying Points in Expiration Ledgers and the Expire Fixed Non-Qualifying Points Using Aggregated Expiration Ledgers Data Processing Engine definitions to consolidate and expire fixed-value non-qualifying points.

## Widget Content

The Remind About Expiring Points widget has the default state and the error state. You can customize both states.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26160e80">State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26160e83">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26160e86">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d26160e80 ">Default</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e83 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e86 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e83 ">Header (1)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e86 ">Consists of a banner and a message. You can change the banner, the message
              text, and the padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e83 ">Body (2)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e86 ">Consists of a message that shows the number of points set to expire and the
              date that the points expire on, by using merge fields. You can remove the merge
              fields and change the text of the message.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e83 ">Footer (3)</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e86 ">Consists of a button that the members can use to get additional details of
              their expiring points and points balance. You can customize the label of the
              button.</td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d26160e80 ">Error</td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e83 ">Background</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e86 ">Consists of the widget’s background. You can add a color or image for the
              background and change the background’s height and padding.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e83 ">Message</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d26160e86 ">Consists of the message that is shown to the members when the widget can’t show
              any data to the members. You can change the text in the message.</td>

          </tr>
        </tbody>
      </table>

![Remind About Expiring Points widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/widgets_points_expire.png)

In Loyalty Widget Designer, you can also decide the members who can view the widget. You can show the widget to:

- All members
- Members who belong to the tiers that you specify
- Members whose points balance for the currency that you specify isn’t less than the value that you specify

## Example for Customizing the Widget in Widget Designer

The loyalty program manager of an airline wants to update the text of the widget to make it specific to the airline industry.

The program manager switches to the default state of the widget and selects the Body section. In the widget properties, the manager expands Message Text and changes the header from ‘Your points are about to expire!’ to ‘Your miles are about to expire!’ Next, the program manager selects the widget body and expands Message Text. The program manager changes the text to: Redeem ‘{memberPointsExpirationDetails.pointsBalance} miles before {memberPointsExpirationDetails.pointsExpirationDate}. Use your miles to buy tickets, access our lounges, upgrade your tickets, or buy our exclusive merchandise.’ Finally, the program manager changes the label of the button in the footer from ‘Learn More’ to ‘Fly with Us.’

## Example for Customizing the Widget in FlexCard Designer

The loyalty program manager of a company wants to replace the word ‘points’ with ‘coins’.

The program manager expands the default state of the widget and selects the header components. On the Properties tab, the program manager changes the header text to ‘Your coins are going to expire.’ Then, the program manager selects the default state message and changes all instances of ‘points’ to ‘coins’ on the Properties tab.

## Preview the Widget

After customizing the widget, the program manager previews the widget. In preview, here are the values that the program manager provides, to view how members view their expiring points.

- Program Name—Enters the name of the loyalty program that the widget is previewed for.
- Membership Number—Enters the membership number of the member that the widget is previewed for.
- Explore Further Url—Enters the URL of the company website where members can purchase tickets.
- Threshold Days—Enters 30 to see the points that expire for the member in the next 30 days. To see the member’s points that expire in the next five days, enter 5.

#### See Also

- [_Salesforce Help_: Apex Class for the Remind Members About Expiring Points Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_points_expire.htm&release=264.0.0&type=5 "Customize the Remind About Expiring Points widget template by adding to the widget, components, and data that aren’t available by default. For example, add merge field that also shows the member’s current points balance.")