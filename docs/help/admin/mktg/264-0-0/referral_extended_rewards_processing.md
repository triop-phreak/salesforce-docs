---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e4aea0d38c326c0a985e8bbe24871cbad5034ba2de6bfae1c34224a82841a76
title: Orchestration of Extended Rewards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_extended_rewards_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_extended_rewards_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17b8b509af8abaa035c30861a5d4408970a8f0c6ef66142d384529eedc4d0354
description: Use extended rewards to gain precise control over your referral programs. Dynamically adjust reward values, control when extended rewards are issued, and communicate them clearly with customers. Gain granular control over the events that trigger rewards. With extended rewards, you can integrate with external platforms to deliver a wider range of rewards. After you activate a referral program with extended rewards, understand how they are processed and connected with external systems.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Orchestration of Extended Rewards

Use extended rewards to gain precise control over your referral programs. Dynamically adjust reward values, control when extended rewards are issued, and communicate them clearly with customers. Gain granular control over the events that trigger rewards. With extended rewards, you can integrate with external platforms to deliver a wider range of rewards. After you activate a referral program with extended rewards, understand how they are processed and connected with external systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

Extended rewards change how your company gives out incentives in referral programs. With extended rewards, you can move beyond vouchers to offer cash back, gift cards, variable amounts, or delayed payouts.

After a referral program offering extended rewards is activated and a referral event is triggered where either the advocate or the referred friend is rewarded, an extended reward record is automatically created with a Pending status.

Your company can apply custom logic to calculate or override the reward value. This custom logic can be defined using various tools. For example, you can use decision tables to dynamically calculate or override the reward value based on specific transaction attributes, or you can use the Data Processing Engine for delayed payouts.

Although a Marketing Cloud Engagement journey is prepared for content delivery, the content is only sent to the target audience after the reward value is finalized.

After the reward value is finalized, the status of the extended reward is changed to Issued, and the journey associated with it is executed. As the reward value was changed, Marketing Cloud Engagement emails are sent with the updated reward value. You can use resources like flows or APEX to integrate with external rewards systems like rewards wallets or subscription management platforms.

Here are a few business scenarios where extended rewards can be used to adjust reward values at runtime.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8103e93">Business Scenario</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8103e96">Custom Logic</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8103e99">Communication and External System Integration</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e93 ">An advocate joins a referral promotion that rewards both the advocate and the referred
            friend based on the friend's first purchase.</td>

          <td data-label="Custom Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e96 ">
            <p>A decision table is used to determine the reward: </p>
            <ul>
              <li>If the referred friend's first purchase is $100-$200, the Advocate receives a $20 store
                credit, and the Referred Friend receives a 15% off their next purchase.</li>

              <li>If the referred friend's first purchase is over $200, the Advocate receives a $30 store
                credit and early access to a new collection, and the Referred Friend receives a $25 store
                credit.</li>

            </ul>
          </td>

          <td data-label="Communication and External System Integration" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e99 ">
            <p>The email is updated with the reward value based on the friend's first purchase. </p>
            <p style="margin-bottom:0;">The
              company intergarted with an retailer rewards wallet and the digital rewards wallet is
              updated instantly upon reward finalization.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e93 ">An existing premium subscriber joins a promotion that rewards advocates based on the
            referred friend's subscription duration.</td>

          <td data-label="Custom Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e96 ">
            <p>A custom Apex class calculates a tiered reward based on the referred friend's
              subscription duration:</p>
            <ul>
              <li>If Referred Friend subscribes for 3 months, Advocate gets 1 month free.</li>

              <li>If Referred Friend subscribes for 6 months, Advocate gets 2 months free and access to a
                new Elite Content module.</li>

              <li>If Referred Friend subscribes for 12 months, Advocate gets 3 months free, Elite Content,
                and a personalized coaching session.</li>

            </ul>
          </td>

          <td data-label="Communication and External System Integration" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e99 ">
            <p>The email is updated with the advocate's subscription end date based on referred
              friend's subscription duration</p>
            <p style="margin-bottom:0;">The company intergarted with a subscription management
              platform and the advocates easily gets access to the exclusive content.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e93 ">An Advocate refers a friend for a credit card. The rewards for both the Advocate and
            the Referred Friend depend on the friend's total spending over their first six months of card
            activation.</td>

          <td data-label="Custom Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e96 ">
            <p>The DPE continuously processes the referred friend's transaction data. It calculates
              their cumulative spending for the initial six-month period, then applies tiered logic to
              determine and issue rewards to both the Advocate and the Referred Friend:</p>
            <ul>
              <li>$100 - $500 Spend: Advocate gets a $20 statement credit. Referred Friend receives 2%
                cashback (up to $20)</li>

              <li>$501 - $1500 Spend: Advocate gets a $50 statement credit. Referred Friend receives 5%
                cashback (up to $75).</li>

              <li>$1,500+ Spend: Advocate gets a $100 statement credit and a complimentary fee waiver for
                one month. Referred Friend receives 7% cashback (up to $150).</li>

            </ul>
          </td>

          <td data-label="Communication and External System Integration" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e99 "> The advocate receives an email confirming their statement credit and any applicable
            fee waiver. For the referred friend, their cashback is automatically applied as a statement
            credit.</td>

        </tr>
        <tr class="">
          <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e93 ">This global hotel chain is running a Member-Get-Member referral promotion for their
            loyalty program. Existing loyalty members automatically become advocates. The rewards for the
            advocate are tiered based on their total successful referrals that join the loyalty program
            as members within the month the promotion runs. All referred friends receive an instant
            welcome into the loyalty program with points.</td>

          <td data-label="Custom Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e96 ">
            <p>A custom flow handles all the reward assignments based on successful referrals:</p>
            <ul>
              <li>For the advocate, the rewards are tiered based on how many friends successfully join the
                loyalty program within the month<ul>
                  <li>One friend joins: 400 loyalty points</li>

                  <li>Two friends join: 600 loyalty points</li>

                  <li>Three or more friends join: 800 loyalty points complimentary room upgrade on their
                    next stay.</li>

                </ul>
              </li>

              <li>For the referred friend:<ul>
                  <li>The friend becomes member of the loyalty program and gets 500 loyalty points and
                    complimentary breakfast for their next booking.</li>

                </ul>
              </li>

            </ul>
          </td>

          <td data-label="Communication and External System Integration" class="slds-cell-wrap" style="vertical-align:top;" headers="d8103e99 ">
            <p>The email is updated with the loyalty points received by the advocate. The referred
              friend receives an email welcoming them to the loyalty program along with the loyalty points
              added.</p>
            <p style="margin-bottom:0;">The company intergarted with a hotel rewards and booking system and complimentary
              services are added to the advocate and friend's loyalty profile</p>
          </td>

        </tr>
      </tbody>
    </table>