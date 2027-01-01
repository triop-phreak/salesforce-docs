---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a59f937f00a6a3ece7f3bc3de83fdbb118916f3fea6bbdd1b531978e98bb2f2
title: Rewards and Audience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_promotion_rewards_audience.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_promotion_rewards_audience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aab5118ae65066ac1b65a7a53279d1b00a6311ed38d8eff02bb28f91fc2227c2
description: In the second step of the guided flow, select the promotion’s rewards, limits, and target audience.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Rewards and Audience

In the second step of the guided flow, select the promotion’s rewards, limits, and target audience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

## Rewards

The promotion template that you select for a promotion decides the rewards and at which stage the rewards are provided. If the promotion template rewards both advocates and their referred party, then you can select the voucher definitions or extended reward definitions you want to use to issue the rewards. You can offer the same or different vouchers and extended rewards to advocates and their referred parties.

If the promotion's template rewards either advocates or their referred party, then you can only select a reward for whom the promotion template rewards. If the promotion's template doesn't reward anyone, you can't select a reward in the Referral Promotion guided flow.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip Before you create a promotion, add the voucher definitions and extended reward definition on the referral program page for the vouchers and extended rewards that you want to offer advocates and their referred party.

## Limits

To stay within the budget of the referral promotion and to ensure that there aren’t fraudulent referrals, you can set limits for advocates. If a promotion template doesn't reward advocates, then you can add limits for advocates of promotions that use the template.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21501e113">Limit Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21501e116">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limit Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21501e113 ">Reward limit</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d21501e116 ">
              <p>Limit for the number of times an advocate can be rewarded for successful referrals.
                The limit can be set for a fixed duration:</p>
              <ul>
                <li>Promotion duration—The limit is applicable for the complete duration of the promotion.
                  After an advocate reaches the limit, they’re no longer rewarded for any successful
                  referral.</li>

                <li>Calendar year—The limit is applicable for a calendar year. After an advocate reaches
                  the limit, they aren’t rewarded for any successful referrals during the current year.
                  They’re again rewarded for the successful referrals in the next year.<p>For example, if
                    the promotion’s reward limit is 5 and the advocate was already rewarded five times in
                    2024, they aren’t rewarded when their sixth referral signs up in 2024. But if the
                    referral signs up in 2025, the advocate is rewarded.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21501e113 ">Daily referral limit</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d21501e116 ">Limit the number of referrals that advocates can submit in a day.</td>

          </tr>
        </tbody>
      </table>

## Target Audience

You can decide the target audience of each promotion. Only advocates who are part of the promotion’s target audience can join the promotion and refer businesses.

You can select the target audience from these options.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21501e178">Target Audience Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21501e181">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Target Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21501e178 ">All advocates</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d21501e181 ">All the advocates of the referral program are the promotion’s target audience.</td>

          </tr>
          <tr class="">
            <td data-label="Target Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21501e178 ">Campaign members</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d21501e181 ">
              <p>Advocates who are members of the selected campaign are the promotion’s target
                audience.</p>
              <p style="margin-bottom:0;">To ensure that an advocate is part of the campaign, the advocate’s account
                record must be a member of the campaign.</p>
            </td>

          </tr>
        </tbody>
      </table>