---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 181d2705053d1009e776bdaae37fe67a88ad0ede8838ff42b371c158a7518b2f
title: Member Profile and Activity Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_commerce_cloud_profile_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_commerce_cloud_profile_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f96add36206d38d72d47a0ec0d466b828396cfacaa7f235fb79c6e63a7e790fa
description: Referral program members can view their membership and reward details on the My Dashboard page. Members can also view the details of their activities on the My Activities page of the B2C Commerce site.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Member Profile and Activity Details

Referral program members can view their membership and reward details on the My Dashboard page. Members can also view the details of their activities on the My Activities page of the B2C Commerce site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## My Dashboard

The member information on My Dashboard is provided by the Referral Management B2C Commerce: Get Member's Profile flow that's available in the provided org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22796e80">Item</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22796e83">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22796e86">limitations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d22796e80 ">Vouchers issued</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22796e83 ">
              <p>List of fixed value vouchers issued to the member.</p>
              <p style="margin-bottom:0;">This list contains only
                vouchers that the member can redeem. The list doesn't contain redeemed, canceled,
                or expired vouchers.</p>
            </td>

            <td data-label="limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d22796e86 ">Members can redeem only Fixed Value-type vouchers on the B2C Commerce
              site.</td>

          </tr>
        </tbody>
      </table>

The dashboard also offers members an option to leave the referral program.

## My Activities

The activity information on My Activities is provided by the Referral Management B2C Commerce: Get Member's Transaction and Ledgers flow that's available in the provided org.

Members can view the details of their activities, sourced from the member's Transaction Journal records. Members can view the number of points that they accrued or redeemed for each activity. Members can also view the transactions that are created for points adjustments and the transactions that are created to credit points for non-purchase activities, such as receiving an enrollment bonus.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)

Note The activities list also contains transaction journals that haven't credited points to or debited points from the member's points balance. For example, transaction journals that are associated with products for which members don't accrue points.