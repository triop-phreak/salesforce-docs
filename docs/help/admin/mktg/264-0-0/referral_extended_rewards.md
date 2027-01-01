---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 629a4c5d97269b89e5b73c31db8bf2c1caee1138d8403b1135ba20368f8ec53f
title: Create Extended Reward Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_extended_rewards.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_extended_rewards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a7df72ef4afb6c37a9d8e1e86a47f3d339b7ef4524a5fa892b22963aa930791
description: Marketing managers can design various reward types for your company's referral program, such as gift cards and cashback for both advocates and referrals. With extended rewards, marketing managers can add multiple reward types within a referral program that resonate with the target audience.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create Extended Reward Definitions

Marketing managers can design various reward types for your company's referral program, such as gift cards and cashback for both advocates and referrals. With extended rewards, marketing managers can add multiple reward types within a referral program that resonate with the target audience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

Before you define an extended reward, work with your admin to complete the prerequisites. See [Extended Rewards Prerequisites](https://help.salesforce.com/s/articleView?id=mktg.referral_extended_reward_setup.htm&language=en_US).

Here are a few business scenarios where marketing managers can create extended reward definitions to reward advocates and their referred friends.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14239e84">Business Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14239e87">Extended Reward</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14239e90">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e84 ">An online streaming service aims to boost individual subscriptions by
              encouraging existing users to refer new subscribers. They offer rewards to both
              advocate and referred friend if the referred friend becomes a subscriber.</td>

            <td data-label="Extended Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e87 ">
              <ul>
                <li>For the advocate and referred friend: Gift card</li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e90 ">An advocate refers a friend who signs up for an annual subscription. The
              advocate and referred friend receive a $10 gift card.</td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e84 ">A popular fitness app wants to expand its user base by encouraging active
              members to refer new users. They offer rewards for new sign-ups.</td>

            <td data-label="Extended Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e87 ">
              <ul>
                <li>For the advocate: Exclusive Content Unlock</li>

                <li>For the referred friend: Extended Membership for 2 weeks</li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e90 ">An advocate refers a friend who downloads and activates the app. The member
              unlocks a new set of advanced workout routines. The friend receives an extended
              membership for 2 weeks.</td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e84 ">An online fashion retailer aims to increase sales by rewarding customers for
              referring friends. They offer tiered discounts based on the referred friend's first
              purchase amount.</td>

            <td data-label="Extended Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e87 ">
              <ul>
                <li>For the advocate and referred friend: Discount Percentage<ul>
                    <li>If the friend's purchase amount is less than or $30, they receive 10%
                      discount</li>

                    <li>If the friend's purchase amount is more than or $30, they receive 15%
                      discount</li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e90 ">A customer refers a friend who makes a $75 first purchase. Both receive a 15%
              discount code for their next order.</td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e84 ">
              <p>A gourmet coffee subscription service wants to grow its subscriber base by encouraging loyal
                customers to refer new coffee lovers. They decide to run a referral promotion as a
                part of their loyalty program. This means all members are automatically advocates,
                and any referred friends automatically become loyalty program members when they
                place their first order.</p>
              <p style="margin-bottom:0;">Their tiered reward
                system benefits both the advocate and the new subscriber. Advocate rewards are
                based on their total successful referrals, while referred friend rewards are based
                on their first order value.</p>
            </td>

            <td data-label="Extended Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e87 ">
              <ul>
                <li>For the advocate:<ul>
                    <li>For first referral: 200 loyalty points</li>

                    <li>For next three referrals (2nd-4th): 400 loyalty points</li>

                    <li>For all other referrals (5th and beyond): 500 loyalty points and $10 Gift
                      card</li>

                  </ul>
                </li>

                <li>For the referred friend:<ul>
                    <li>If the friend's order is $30 or more, they receive 300 loyalty points</li>

                    <li>If the friend's order is $15 or more but less than $30, they get 150
                      loyalty points</li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d14239e90 ">
              <p>An advocate refers a friend who places a first subscription order worth $30</p>
              <ul>
                <li>The advocate receives 200 loyalty points</li>

                <li>The referred friend receives 300 loyalty points.</li>

              </ul>
              <p>The advocate refers another friend who places a first subscription order worth
                $12</p>
              <ul>
                <li>The advocate receives 400 loyalty points.</li>

                <li>The referred friend receives 150 loyalty points.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Here are a few things to consider when you create extended reward definitions:

- Unit Cost—The expense incurred by the company to provide one reward.
- You can define extended rewards, but you must set up external systems to implement them. Use services like Flows or Apex to create processes for integrating with external downstream reward systems.
- You can set up processes to determine criteria for offering advocates or their referred friends additional rewards. If they meet these criteria, you can provide higher payouts or extra rewards.

1. On the Extended Rewards Definitions related list of your referral program, click **New**.
2. Define your reward type, and select **Active**.
    
    Ensure that your referral program name reflects in the Source Reference field.
3. Save your changes.

The extended reward definition is activated and is ready to issue rewards.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example The marketing manager at Cloud Kicks wants to issue a cashback of $5 to advocates when a referral signs up.

Here are the details of the extended reward definition.

- Name: Earn a cashback
- Description: Shop for $50, get a cashback of $5
- Type: Cashback
- Source Reference: NTO Referral Program
- Partner Account: Ursa Major
- Unit Cost: $5
- Image: https://rewardimage.jpg

When marketing managers create a custom promotion template, they can configure an extended reward of $5 cashback for a shopping amount of $50. They can then design referral promotions using this template and issue the cashback reward to the advocates.