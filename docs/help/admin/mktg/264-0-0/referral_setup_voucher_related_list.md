---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 248fed3697bf7ab178b3a5c8d45fc0f5aefd8ccb503f5d73e6eef616285bb7be
title: Add the Vouchers Related List to Person Account and Contact
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_voucher_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_voucher_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3fa4310956bee2d690e22ec8264b3b1ba01b70c056d26f08bbe38c429c89c20
description: In Referral Marketing orgs, advocates have a Contact record and a Loyalty Program Member record, while referred friends have a Person Account record and a Contact record. Marketing managers can view vouchers that are issued to advocates and friends on their Contact, Loyalty Program Member, or Person Account records. The Voucher related list is added by default on the Loyalty Program Member page layout. To ensure marketing managers can view issued vouchers on Contact and Person Account records, add the Vouchers related list to the Contact page layouts and the Person Account page layouts that marketing managers view.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add the Vouchers Related List to Person Account and Contact

In Referral Marketing orgs, advocates have a Contact record and a Loyalty Program Member record, while referred friends have a Person Account record and a Contact record. Marketing managers can view vouchers that are issued to advocates and friends on their Contact, Loyalty Program Member, or Person Account records. The Voucher related list is added by default on the Loyalty Program Member page layout. To ensure marketing managers can view issued vouchers on Contact and Person Account records, add the Vouchers related list to the Contact page layouts and the Person Account page layouts that marketing managers view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21147e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21147e72 ">To add a related list to a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21147e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, click **Object Manager**.
2. In the Quick Find box, enter Contact, or Person Account and select it.
3. Click **Page Layouts**.
4. Open the page layout that marketing managers view.
5. From the Related Lists section, add the Vouchers related list to the page layout.
6. Save your changes.