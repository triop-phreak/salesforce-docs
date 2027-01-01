---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad9926bf6f5cf757095fb885ed57d47d7a37212bbd445f8f84abd7bd28a0b8ca
title: Rewards and Audience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_wizard_step_reward_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_wizard_step_reward_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1f106ca7f7c3e085874c52acb0e4b3382f684425cace9ec8cadf0c07d7f69b2
description: In the second step of the guided flow, select the promotion’s rewards, limits, and target audience.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Rewards and Audience

In the second step of the guided flow, select the promotion’s rewards, limits, and target audience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Rewards

The promotion template that you select for a promotion decides who the promotion's rewards and at which stage the rewards are provided. If the promotion template rewards both advocates and their referred friends, then you can select the reward definitions you want to use to offer the rewards. You can offer the same reward or different rewards to advocates and their referred friends.

If the promotion's template rewards either advocates or their referred friends, then you can only select a reward for the person who the promotion template rewards. If the promotion's template doesn't reward anyone, you can't select a reward in the Referral Promotion guided flow.

Select rewards for advocates and friends for the referral stages.

 
| Reward Type | description |
| --- | --- |
| Voucher | The defined vouchers appear in the Reward picklist. Select a voucher. |
| Extended Rewards | The defined extended rewards are listed in the Reward Type picklist. Select a reward and enter a reward name and a value. |

Based on the rewards you select, the communication assets display voucher or extended reward details.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip Before you create a promotion, add the voucher definitions and extended reward definitions on the referral program page for the rewards that you want to offer advocates and their referred friends.

## Limits

To stay within the budget of the referral promotion and to ensure that they aren’t fraudulent referrals, you can set limits for advocates. If a promotion template doesn't reward advocates, then you can add limits for advocates of promotions that use the template.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16880e134">Limit Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16880e137">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limit Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16880e134 ">Reward limit</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d16880e137 ">
              <p>Limit for the number of times an advocate can be rewarded for successful
                referrals. The limit can be set for a fixed duration:</p>
              <ul>
                <li>Promotion duration—The limit is applicable for the complete duration of
                  the promotion. After an advocate reaches the limit, they’re no longer rewarded
                  for any successful referral.</li>
                <li>Calendar year—The limit is applicable for a calendar year. After an
                  advocate reaches the limit, they aren’t rewarded for any successful referrals
                  during the current year. They’re again rewarded for the successful referrals in
                  the next year.<p>For example, if the promotion’s reward limit is 5 and the
                    advocate was already rewarded five times in 2024, they aren’t rewarded when
                    their sixth referral signs up in 2024. But if the referral signs up in 2025,
                    the advocate is rewarded.</p>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16880e134 ">Daily referral limit</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d16880e137 ">
              <p>Limit the combined total of email and mobile referrals that advocates can
                submit within a 24-hour rolling window through the Refer A Friend
                widget.</p>
              <p style="margin-bottom:0;">The limit applies only to referrals sent through the widget.
                Advocates can share their referral link or code through external channels—such as
                personal email accounts and social media—as many times as they want.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Target Audience

You can decide the target audience of each promotion. Only program advocates who are part of the promotion’s target audience can join the promotion and refer their friends.

You can select the target audience from these options.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16880e195">Target Audience Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16880e198">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Target Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16880e195 ">All advocates</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d16880e198 ">All the advocates of the referral program are the promotion’s target
              audience.</td>

          </tr>
          <tr class="">
            <td data-label="Target Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16880e195 ">Campaign members</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d16880e198 ">
              <p>Advocates who are members of the selected campaign are the promotion’s target
                audience.</p>
              <p style="margin-bottom:0;">To ensure that an advocate is part of the campaign, the advocate’s
                contact record must be a member of the campaign.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16880e195 "><span>Data 360</span> segment members</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d16880e198 ">
              <p>Advocates who are part of the selected <span>Data 360</span> segment
                are the promotion’s target audience.</p>
              <p style="margin-bottom:0;">To select a <span>Data 360</span>
                segment, the org must have <span>Data 360</span> enabled.</p>
            </td>

          </tr>
        </tbody>
      </table>

If your company uses Marketing Cloud Next as the promotion communication method, you must usee Data 360 segments as the target audience for promotions.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip

Before you select the promotion’s target audience, use the [Customer Likelihood to Referring](https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_referring_predictions_app_assets.htm&release=264.0.0&type=5 "The template configuration that you created to predict the likelihood of advocates referring their friends installs a CRM Analytics app. The Advocates' Likelihood to Refer app template contains preconfigured recipes that generate datasets, a model, and a dashboard.") dashboard to find the customers who are most likely to refer their friends. The dashboard scores customers on their probability to refer and provides demographic insights about the probability to refer.