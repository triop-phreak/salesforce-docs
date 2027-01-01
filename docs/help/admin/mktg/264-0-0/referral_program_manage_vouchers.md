---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09d696d17196cef19aa63fbb43d1a75d7f92de9020f96cfc0020e57417e57199
title: Track Issued Vouchers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_manage_vouchers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_manage_vouchers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6d57027e23dfbcaa1d03c744f4066eefbba3c893becc6266d692a3f12bbbade
description: Vouchers issued to advocates are associated with the advocate's contact and vouchers issued to referred friends are associated with the friend's person account. Marketing managers can keep a track of the vouchers issued to a person by viewing their contact or person account.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Track Issued Vouchers

Vouchers issued to advocates are associated with the advocate's contact and vouchers issued to referred friends are associated with the friend's person account. Marketing managers can keep a track of the vouchers issued to a person by viewing their contact or person account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10015e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10015e72 ">To track issued vouchers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10015e72 ">
              <p>View permission on:</p>
              <ul>
                <li>Contact</li>

                <li>Account</li>

                <li>Voucher</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you try to view a person’s issued vouchers, ensure that the admin adds the Vouchers related list on the Contact page layout and on the Person Account page layout that you’re viewing.

1. From the App Launcher, find and select **Contact** or **Person Accounts**.
2. From the list view, open the record of the person whose vouchers you want to view.
3. Click **Related**.
4. From the Vouchers related list, open the voucher that you want to view.
5. Review the details of the voucher such as value, status, and expiration date.