---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fdd7c124cf1d5f2b5d1223e11f954bb58e6371facf91ec32a477dd99d5958ed
title: Track Referrals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_manage_referrals.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_manage_referrals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af8c2c90b565411dd88516aa2dd3a759d7eb5a274f22491cfa7e50c2725ee096
description: Referral records help marketing managers track the progress of an advocate’s referral. When an advocate’s referral progresses across the promotion stages, the Referral record is also updated to the current stage.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Track Referrals

Referral records help marketing managers track the progress of an advocate’s referral. When an advocate’s referral progresses across the promotion stages, the Referral record is also updated to the current stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16220e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16220e72 ">To view transaction journals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16220e72 ">
              <p>Referral Marketing permission set</p>
              <p>AND</p>
              <p>View permission on:</p>
              <ul>
                <li>Loyalty Program</li>

                <li>Promotion</li>

                <li>Referral</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

You can review these key details in a Referral record:

- Referrer—The contact of the advocate.
- Party—The contact of the referred friend.
- Promotion—The promotion as part of which the advocate referred their friend.
- Current Promotion Stage—The stage that the referral is at currently. The stage changes as the referral progresses through the various promotion stages.

1. On the Promotions related list of your referral program, click the promotion whose referral you want to view.
2. Click **Referrals**.
3. Click the name of the referral that you want to view.