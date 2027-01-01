---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb3a22236705fb544c77cc76ceabbd8d71c52fb6391d7362653fad47962d7ae3
title: Marketing Cloud Engagement Journeys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_activation_result_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_activation_result_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fbc1043a9b1ff3d0d89b9b9e01c2da3db9ecd86ba10daf0477cee86fbdf8a70
description: Referral Marketing uses journeys in Marketing Cloud Engagement to send messages to advocates and their referred friends as they progress along the promotion stages. A promotion's journeys are created in the Engagement business unit that's associated with the promotion.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Marketing Cloud Engagement Journeys

Referral Marketing uses journeys in Marketing Cloud Engagement to send messages to advocates and their referred friends as they progress along the promotion stages. A promotion's journeys are created in the Engagement business unit that's associated with the promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)

Important Journeys are automatically created for promotions associated with an Engagement business unit that's connected with Referral Marketing.

## Journey Configuration

Unique journeys are created for each stage of a promotion. If a stage sends messages to both advocates and their referred friends, two journeys are created for the stage. One journey sends messages to advocates and another sends messages to the referred friends. Only active messages of a promotion stage are added to its journey. A journey isn't created if a stage doesn't have active messages.

The names of journeys consist of three parts. The first part contains the name of the stage that the journey belongs to. The second part indicates who the journey sends messages to, advocates or their referred friends. The last part of the journey name contains the promotion code. The naming convention of journeys enables marketing managers to easily locate journeys in Journey Builder.

When rewarding advocates and referred friends, journeys are executed immediately after a voucher is issued. However, for promotions offering extended rewards, journey execution is triggered only after the reward value is finalized. This ensures that Marketing Cloud Engagement emails automatically reflect any updated or dynamically calculated reward amounts. See [Orchestration of Extended Rewards](https://help.salesforce.com/s/articleView?id=mktg.referral_extended_rewards_processing.htm&language=en_US).

Along with each journey, a data extension is also created. A journey's data extension determines who the journey sends messages to. The data extension's name consists of the stage that the extension belongs to and the code of the promotion that it belongs to.

## Stage 1—Promotion Launched

For the first stage of a promotion, only one journey is created because the messages of the first stage are sent only to advocates. The journey sends the promotion launch message six hours after the promotion is activated. The message is sent to all advocates who are part of the promotion's referral program and are part of the promotion's target audience. If an advocate is added to the referral program after the promotion is activated, the journey sends the promotion launch message to new advocates after they're added. After the journey's first run, journey is scheduled to run every hour.

After the launch message is sent, the journey also sends the reminder message to advocates who didn't join the promotion.

The journey uses the PromotionLaunched data extension to get the details of whom to send the messages to and resolve the message merge fields.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To change the delivery schedule of messages, see [Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_studio.htm&language=en_US).

## Stage 2—Advocate Joins Promotion

For the second stage of a promotion, only one journey is created because the messages of the second stage are sent only to advocates. The journey sends a message with a unique referral URL to advocates who have joined the promotion. If an advocate doesn't refer any of their friends, the journey sends the reminder message.

The journey uses the AdvocateJoinsPromotion data extension to get the details of whom to send the messages to and resolve the message merge fields. The journey is designed to run whenever an advocate is added to the data extension.

## Stage 3

In the third stage of a promotion, messages are sent to the referred friends. If the promotion's template rewards advocates during the third stage, a message is also sent to the advocates to inform them about the referral reward.

Here are the journeys that are created for the third stage:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15118e123">Promotion Template Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15118e126">Journeys Created</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Promotion Template Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e123 ">Advocates aren't rewarded during the third stage</td>

            <td data-label="Journeys Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e126 ">
              <p>A journey is created to send the Share Referral Code message and the Remind
                Friends to Sign Up message to referred friends. If friends are rewarded at this
                stage, the messages also contain the details of the reward.</p>
              <p style="margin-bottom:0;">The journey uses a
                data extension to get the details of whom to send the messages to and to resolve
                the message merge fields. The journey is designed to run whenever a friend is
                added to the data extension.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Promotion Template Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e123 ">Advocates are rewarded during the third stage</td>

            <td data-label="Journeys Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e126 ">
              <ul>
                <li>A journey is created to send the Share Referral Code message and the Remind
                  Friends to Sign Up message to referred friends. If friends are rewarded at this
                  stage, the messages also contain the details of the reward.<p>The journey uses a
                    data extension to get the details of whom to send the messages to and to
                    resolve the message merge fields. The journey is designed to run whenever a
                    friend is added to the data extension.</p>
                </li>

                <li>A journey is created to send the Inform Advocate About Reward for Referring
                  Friend message to advocates who have referred their friends.<p>The journey uses
                    a data extension to get the details of whom to send the message to and to
                    resolve the message merge fields. The journey is designed to run whenever an
                    advocate is added to the data extension.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Stage 4

In the fourth stage of a promotion, messages are sent to referred friends who engage or sign up with the brand. If the promotion's template rewards advocates during the third stage, a message is also sent to advocates to inform them about the referral reward.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15118e190">Promotion Template Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15118e193">Journeys Created</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Promotion Template Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e190 ">Advocates aren't rewarded during the fourth stage</td>

            <td data-label="Journeys Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e193 ">
              <p>A journey is created to send the Thank Friends for Signing Up message and the
                Remind Friends to Complete Activity message to referred friends who engage or sign
                up with the brand. If friends are rewarded at this stage, the messages also contain
                the details of the reward.</p>
              <p style="margin-bottom:0;">The journey uses a data extension to get the details of
                whom to send the messages to and to resolve the message merge fields. The journey
                is designed to run whenever a friend is added to the data extension.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Promotion Template Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e190 ">Advocates are rewarded during the fourth stage</td>

            <td data-label="Journeys Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e193 ">
              <ul>
                <li>A journey is created to send the Thank Friends for Signing Up message and the
                  Remind Friends to Complete Activity message to referred friends who have engaged
                  or signed up with the brand. If friends are rewarded at this stage, the messages
                  also contain the details of the reward.<p>The journey uses a data extension to
                    get the details of whom to send the messages to and to resolve the message
                    merge fields. The journey is designed to run whenever a friend is added to the
                    data extension.</p>
                </li>

                <li>A journey is created to send the Inform Advocate About Reward after Friend
                  Signs Up message to advocates whose referred friends engage or sign up with the
                  brand.<p>The journey uses a data extension to get the details of whom to send
                    the message to and to resolve the message merge fields. The journey is
                    designed to run whenever an advocate is added to the data extension.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Stage 5

In the fifth stage of a promotion, messages can be sent to both advocates and their friends, or either of them. At this stage, messages are sent only if this stage rewards advocates or their referred friends, or both of them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15118e257">Promotion Template Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15118e260">Journeys Created</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Promotion Template Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e257 ">Advocates are rewarded during the fifth stage</td>

            <td data-label="Journeys Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e260 ">
              <p>A journey is created to send the Inform Advocate About Friend's Activity
                message to advocates whose referred friends complete the activity that completes the
                promotion journey for the advocate and the friend. The message contains the details
                of the reward provided to the advocates.</p>
              <p style="margin-bottom:0;">The journey uses a data extension to get
                the details of whom to send the messages to and to resolve the message merge
                fields. The journey is designed to run whenever an advocate is added to the data
                extension.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Promotion Template Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e257 ">Friends are rewarded during the fifth stage</td>

            <td data-label="Journeys Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e260 ">
              <p>A journey is created to send the Inform Friend About Activity Reward message to
                referred friends who complete the activity that completes the promotion journey for
                the friend and the advocate who referred them. The message contains the details of
                the reward provided to the friend.</p>
              <p style="margin-bottom:0;">The journey uses a data extension to get the
                details of whom to send the messages to and to resolve the message merge fields.
                The journey is designed to run whenever a friend is added to the data
                extension.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Promotion Template Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e257 ">Advocates and their friends are rewarded during the fifth stage</td>

            <td data-label="Journeys Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e260 ">
              <ul>
                <li>A journey is created to send the Inform Advocate About Friend's Activity
                  message to advocates whose referred friends complete the activity that completes
                  the promotion journey for the advocate and the friend. The message contains the
                  details of the reward provided to the advocates.<p>The journey uses a data
                    extension to get the details of whom to send the messages to and to resolve
                    the message merge fields. The journey is designed to run whenever an advocate
                    is added to the data extension.</p>
                </li>

                <li>A journey is created to send the Inform Friend About Activity Reward message
                  to referred friends who complete the activity that completes the promotion
                  journey for the friend and the advocate who referred them. The message contains
                  the details of the reward provided to the friend.<p>The journey uses a data
                    extension to get the details of whom to send the messages to and to resolve
                    the message merge fields. The journey is designed to run whenever a friend is
                    added to the data extension.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Promotion Template Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e257 ">Advocates aren't rewarded during the fifth stage.</td>

            <td data-label="Journeys Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d15118e260 ">
              <p>A journey is created to send the Inform Advocate About Friend's Activity
                message to advocates whose referred friends complete the activity that completes the
                promotion journey for the advocate and the friend.</p>
              <p style="margin-bottom:0;">The journey uses a data
                extension to get the details of whom to send the messages to and to resolve the
                message merge fields. The journey is designed to run whenever an advocate is added
                to the data extension.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Message Sender

The sender profile associated with the send classification of the promotion's Engagement business unit is used to send the messages.