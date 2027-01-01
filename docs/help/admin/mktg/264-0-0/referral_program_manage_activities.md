---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e418c593b56d979ce965cefadbe8cb32ee5c704a2f6efbc2c58edcc9e11489a
title: Manage Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_manage_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_manage_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf099199f19b4e4828b105066de2dc4a1725199225a758c33c277ba07d68c6f3
description: While marketing managers review the performance of a referral program and its promotions, they can review the activities completed by advocates and their referred friends.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Manage Activities

While marketing managers review the performance of a referral program and its promotions, they can review the activities completed by advocates and their referred friends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7766e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7766e72 ">To view transaction journals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7766e72 ">
              <p>Referral Marketing permission set</p>
              <p>AND</p>
              <p>View permission on:</p>
              <ul>
                <li>Loyalty Program</li>

                <li>Transaction Journal</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On your referral program, click **Transaction Journals**.
2. Click the journal number of the activity that you want to view.
3. On the Vouchers related list, review the voucher issued for the activity.
4. On the Details tab, review these details: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d7766e138-option" id="d7766e142">Journal Subtype</th>

            <td style="vertical-align:top;" headers="d7766e138-desc d7766e142">Provides information about the type of activity that the transaction was created
              for.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d7766e138-option" id="d7766e151">Program Member</th>

            <td style="vertical-align:top;" headers="d7766e138-desc d7766e151">Provides information about the advocate associated with the activity. The advocate is
              associated only with transaction journals of the subtypes Advocate Enrollment and Advocate
              Purchase.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d7766e138-option" id="d7766e160">Party</th>

            <td style="vertical-align:top;" headers="d7766e138-desc d7766e160">Provides information about the person who completes the activity.<p>For transactions
                of the subtype Advocate Enrollment, the party is the advocate. For transactions of other
                subtypes, the party is the referred friend.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d7766e138-option" id="d7766e171">Referral</th>

            <td style="vertical-align:top;" headers="d7766e138-desc d7766e171">Provides details of the advocate’s referral of a friend.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d7766e138-option" id="d7766e180">Promotion</th>

            <td style="vertical-align:top;" headers="d7766e138-desc d7766e180">Provides information about the promotion as part of which the activity was
              completed.</td>

          </tr>
        </tbody></table>
5. To view the activities of a promotion:
    1. Go back to the referral program.
    2. From the Promotions related list, click the promotion that you want to review.
    3. Click **Transaction Journals**.