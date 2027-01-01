---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98ca98fe4afd594f876cff8c250c92629f442efe6d910666e1872c236835f16e
title: Add the Extended Rewards Related List to Business Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_setup_voucher_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_setup_voucher_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 223cea5d15cd39d16663375cfb7bac0138912e598ad108a385a26154e2f8cbfb
description: In B2B Referral Management orgs, advocates have Account and Loyalty Program Member records, while referred parties have Lead, Opportunity, and Account records. Channel managers can view extended rewards that are issued to advocates and their referred parties on their Account and Loyalty Program Member records. Channel managers can view issued extended rewards on Loyalty Program Member records by default. To also view issued vouchers on Account records, add the Vouchers related list to Account page layout.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add the Extended Rewards Related List to Business Account

In B2B Referral Management orgs, advocates have Account and Loyalty Program Member records, while referred parties have Lead, Opportunity, and Account records. Channel managers can view extended rewards that are issued to advocates and their referred parties on their Account and Loyalty Program Member records. Channel managers can view issued extended rewards on Loyalty Program Member records by default. To also view issued vouchers on Account records, add the Vouchers related list to Account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20911e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20911e90 ">To add a related list to a page layout</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20911e90 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, click **Object Manager**.
2. In the Quick Find box, enter Account.
3. Click **Page Layouts**.
4. Open the page layout that channel managers view.
5. From the Related Lists section, add the Extended Rewards related list to the page layout.
6. Save your changes.