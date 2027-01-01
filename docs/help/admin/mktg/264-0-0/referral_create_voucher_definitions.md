---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6f6dda8798c3da40aac32ca0ae5608c905e45d4cd1486bf31bc8e9d1ba3a1ac
title: Create Voucher Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_create_voucher_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_create_voucher_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa57793ac1cbbc05c2d15b3ba2f0d29227c465bb7738d798b5799c265e70a0a3
description: Marketing managers create voucher definitions that act as templates to issue vouchers. The values that marketing managers add in a voucher definition are used as the values of the vouchers.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create Voucher Definitions

Marketing managers create voucher definitions that act as templates to issue vouchers. The values that marketing managers add in a voucher definition are used as the values of the vouchers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11604e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e72 ">To create a voucher definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e72 ">
              <p>Referral Marketing permission set</p>
              <p>AND</p>
              <p>Edit permission on:</p>
              <ul>
                <li>Loyalty Program</li>

                <li>Voucher Definition</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Marketing managers can choose the type of voucher definition from these options:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11604e129">Business Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11604e132">Voucher Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11604e135">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e129 ">A voucher offers a fixed value discount and must be redeemed within a month
              after it’s issued.</td>

            <td data-label="Voucher Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e132 ">
              <ul>
                <li>Type: Fixed value</li>

                <li>Expiration model: Period</li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e135 ">
              <ul>
                <li>Voucher name: Give $10, Get $10</li>

                <li>Description: Refer a friend and both you and your friend get a $10 voucher
                  that’s valid for a month</li>

                <li>Type: Fixed Value</li>

                <li>Face Value: 10</li>

                <li>Expiration Type: Period</li>

                <li>Expiration Period: 1</li>

                <li>Expiration Period Unit: Months</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e129 ">A voucher offers a fixed value discount and must be redeemed before a
              particular date.</td>

            <td data-label="Voucher Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e132 ">
              <ul>
                <li>Type: Fixed value</li>

                <li>Expiration model: Fixed date</li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e135 ">
              <ul>
                <li>Voucher name: Give $10, Get $10</li>

                <li>Description: Refer a friend and both you and your friend get a $10 voucher
                  that’s valid until November 30</li>

                <li>Type: Fixed Value</li>

                <li>Face Value: 10</li>

                <li>Expiration Type: Fixed Date</li>

                <li>Expiration Date: November 30</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e129 ">A voucher offers a percentage discount and must be redeemed within 10 days
              after it’s issued.</td>

            <td data-label="Voucher Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e132 ">
              <ul>
                <li>Type: Discount percentage</li>

                <li>Expiration model: Period</li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e135 ">
              <ul>
                <li>Voucher name: Shop within 10 days and get 5% off</li>

                <li>Description: Refer a friend and both you and your friend get 5% off on a
                  purchase made within 10 days</li>

                <li>Voucher name: Shop within 10 days and get 5% off</li>

                <li>Type: Discount Percentage</li>

                <li>Discount Percentage: 5</li>

                <li>Expiration Type: Period</li>

                <li>Expiration Period: 10</li>

                <li>Expiration Period Unit: Days</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e129 ">A voucher offers a percentage discount and must be redeemed before a particular
              date.</td>

            <td data-label="Voucher Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e132 ">
              <ul>
                <li>Type: Discount percentage</li>

                <li>Expiration model: Fixed date</li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e135 ">
              <ul>
                <li>Voucher name: Shop before December 31 and get 5% off</li>

                <li>Description: Refer a friend and both you and your friend get 5% off on a
                  purchase before year end</li>

                <li>Type: Discount Percentage</li>

                <li>Discount Percentage: 5</li>

                <li>Expiration Type: Fixed Date</li>

                <li>Expiration Date: December 31</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e129 ">A voucher offers a free product and must be redeemed within a week after it’s
              issued.</td>

            <td data-label="Voucher Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e132 ">
              <ul>
                <li>Type: Product or service</li>

                <li>Expiration model: Period</li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e135 ">
              <ul>
                <li>Voucher name: Give and Get Customized Laces</li>

                <li>Description: Refer a friend and both you and your friend get a custom pair of
                  laces free with a purchase made within 7 days</li>

                <li>Type: Product or Service</li>

                <li>Expiration Type: Period</li>

                <li>Expiration Period: 7</li>

                <li>Expiration Period Unit: Days</li>

                <li>Product: Customized laces</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e129 ">A voucher offers a free service and must be redeemed before a particular
              date.</td>

            <td data-label="Voucher Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e132 ">
              <ul>
                <li>Type: Product or service</li>

                <li>Expiration model: Fixed date</li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11604e135 ">
              <ul>
                <li>Voucher name: Give and Get a Free Shoe Laundry</li>

                <li>Description: Refer a friend and both you and your friend get a free shoe
                  laundry service before October 15</li>

                <li>Type: Product or Service</li>

                <li>Expiration Type: Fixed Date</li>

                <li>Expiration Date: October 15</li>

                <li>Product: Free shoe laundry</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Here are a few other key fields to consider while you create voucher definitions:

- Effective Date—Select the date from when the voucher definition can be used to issue vouchers.
- Cost Per Voucher—Enter the liability that the company incurs each time a voucher is issued using the definition.
- Partial Redeemable—Select to let advocates and friends use the voucher across multiple purchases. This option is available only for fixed value vouchers.
- Code Prefix, Code Suffix, and Autogenerated Code Length—Enter the prefix, suffix, and length of the voucher code.
    
    The prefix and the suffix are used in the unique automatically generated voucher code, and the length determines the voucher code length. If you don’t specify any of these values, a unique eight-character code is generated for each issued voucher. Advocates and friends use their voucher code to redeem their voucher.

1. On the Voucher Definitions related list of your referral program, click **New**.
2. Define your voucher definition, and select **Active**.
3. Save your changes.

The voucher definition is activated and is ready to issue vouchers.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example The marketing manager at Cloud Kicks wants to issue a $10 voucher to advocates and a $5 voucher to friends. Both vouchers are valid for two weeks and have a specific voucher code pattern.

Here are the details of each voucher definition:

- Voucher definition for advocates:
    - Name: Shop within 14 days, get $10 Off
    - Type: Fixed Value
    - Expiration Type: Period
    - Expiration Period: 14
    - Expiration Period Unit: Days
    - Effective Date: November 14, 2023
    - Code Prefix: ADV10
    - Autogenerated Code Length: 10
- Voucher definition for friends:
    - Name: Shop within 14 days, get $5 Off
    - Type: Fixed Value
    - Expiration Type: Period
    - Expiration Period: 14
    - Expiration Period Unit: Days
    - Effective Date: November 14, 2023
    - Code Prefix: FRND5
    - Autogenerated Code Length: 12