---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89ab39aa7f2ba661ebac8c8dec6962f71472df7188bf55a95e3e2e764a5c32f8
title: Activate Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c0548ae9f50596543d6b353d349861d73fa3859f9916286ea838865a3db45f4
description: Activate your promotion on the day when you want to launch the promotion for the target audience. If you've activated the promotion's launch email, then the launch email is sent to the target audience after the promotion is activated. After the promotion is activated, advocates can start joining the promotion from the promotion's start date.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Activate Promotions

Activate your promotion on the day when you want to launch the promotion for the target audience. If you've activated the promotion's launch email, then the launch email is sent to the target audience after the promotion is activated. After the promotion is activated, advocates can start joining the promotion from the promotion's start date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20019e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20019e72 ">To activate a referral promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20019e72 ">
              <p>Referral Marketing permission set</p>
              <p>Marketing Cloud Authorization permission set</p>
              <p>AND</p>
              <p>Edit permission on:</p>
              <ul>
                <li>Loyalty Program</li>

                <li>Promotion</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip After a promotion is configured, don’t activate the promotion until its launch date. Emails are sent to the promotion's target audience after the promotion is activated. Activate the promotion on the day when you want to announce the promotion to the promotion's target audience. If Marketing Cloud Engagement sends the emails, the initial launch email is sent six hours after the promotion is activated. Subsequent journey runs occur at one-hour intervals.

1. On the Promotions related list of a referral program, click the promotion name.
2. Click **Activate**.
    
    It takes a few minutes for the promotion to be activated. You can review the activation status in the Journey tab of the promotion.

After activation, journeys are created in the promotion's Marketing Cloud Engagement business unit for each promotion stage that contains active emails. The journeys automatically send emails to advocates and their referrals as they progress through each promotion stage.

If your communication method is Marketing Cloud Next, you can update the promotion journey stages.