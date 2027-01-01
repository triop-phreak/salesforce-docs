---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04ff147aef72d565edfcd0d05e96aef255cb8bd224293e02ddda3efa8f273b48
title: How Activities are Tracked in Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_config_activities_explain.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_activities_explain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2da3b8da11cd397966f4a3b8037aa47d7de8ae2b78f5fca71244f5791f47845
description: A referral promotion must track activities that advocates and their referred friends complete through the promotion's stages. For activities in each stage, a set of records is created or updated, and emails are sent to either the advocates or their referred friends.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Activities are Tracked in Referral Marketing

A referral promotion must track activities that advocates and their referred friends complete through the promotion's stages. For activities in each stage, a set of records is created or updated, and emails are sent to either the advocates or their referred friends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Understand How a Promotion's Template Determines How the Promotion's Activities are Tracked

The stages of different promotions vary based on the promotion's template. A promotion's template decides the names of the last three stages, at which stage advocates and their referred friends are rewarded, and the activities that trigger rewards. The records to track each stage’s activities differ based on when the promotion's template rewards the advocates and their referred friends.

The first two stages of each promotion template are locked. You can't track referral activities for the Promotion Launched stage and the Advocate Refers Friend stage. During the Advocate Refers Friend stage, advocates join the referral promotion. To learn more about advocate enrollment, see [Advocate Enrollment](https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_enrollment.htm&release=264.0.0&type=5 "After marketing managers activate referral promotions, the marketing manager, the admin, and the developer can decide how they want the brand’s advocates to join the referral promotions. For a promotion, the brand can choose to either embed the promotion’s widget on a site or use a business API to process advocate enrollments.").

These records are created or updated when you create a referral promotion with the Refer a Friend promotion template.

![The stages of a Refer a Friend template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_refer_friend_template.png)

## Stage 3

In the third stage of the promotion, advocates refer their friends, and records are created to track their activities.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:60%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e106">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e109">Records Created</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e112">Emails Sent</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e106 ">Advocates and their referred friends aren't rewarded.</td>

            <td data-label="Records Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e109 ">
              <ul>
                <li>Contact—A record is created for the referred friend to track the details of
                  the friend.<p>If the advocate referred their friend by using the Refer A Friend
                    widget, the Name and Email fields store the friend’s email address.</p>
                </li>

                <li>Person Account—A record is created for the referred friend to track the
                  details of the friend.<p>If the advocate referred their friend by using the
                    Refer A Friend widget, the Name and Email fields store the friend’s email
                    address.</p>
                </li>

                <li>Referral—A record is created to track the advocate’s referral of the friend.
                  The record is associated with:<ul>
                    <li>Advocate’s contact record</li>

                    <li>Friend’s contact record</li>

                    <li>Promotion record</li>

                    <li>Promotion Stage record that represents the promotion's third stage</li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Emails Sent" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e112 ">
              <p>Referred friends get these emails:</p>
              <ul>
                <li>Share Referral Code</li>

                <li>Remind Friends to Sign Up</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Stage 4

In the fourth stage of a promotion, referred friends engage with the brand for the first time. Records are updated or created to track the activities of advocates and their referred friends, and to reward referred friends.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:60%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e195">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e198">Records Created</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e201">Emails Sent</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e195 ">Friends are rewarded after they sign up</td>

            <td data-label="Records Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e198 ">
              <ul>
                <li>Contact—If a contact record isn’t present for the friend, a record is created
                  to track the friend’s details.</li>

                <li>Person Account—If a person account record isn’t present for the friend, a
                  record is created to track the friend’s details.</li>

                <li>Referral—The record that tracks the friend’s referral is updated and the
                  promotion stage is changed to the name of the current stage.<p>If a referral
                    record isn’t present for the friend’s referral, a record is created and
                    associated with:</p>
                  <ul>
                    <li>Friend’s contact record</li>

                    <li>Advocate’s contact record</li>

                    <li>Promotion record</li>

                    <li>Promotion Stage record that represents the promotion's fourth stage</li>

                  </ul>
                </li>

                <li>Voucher—A record is created to track the details of the voucher issued to the
                  friends. The voucher is associated with the transaction journal that tracks the
                  activity that the friend is rewarded for.</li>

                <li>Transaction Journal—A record is created to track the activity that the friend
                  is rewarded for. The transaction journal is of the type Referral and the subtype
                  represents the activity that the friend is rewarded for. The transaction journal
                  is associated with:<ul>
                    <li>Friend’s contact record</li>

                    <li>Referral record</li>

                    <li>Promotion record</li>

                    <li>Referral program record</li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Emails Sent" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e201 ">
              <p>Referred friends get these emails with the details of the reward that they receive:</p>
              <ul>
                <li>Thank Friends for Signing Up</li>

                <li>Remind Friends to Complete Activity</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Stage 5

In the fifth stage of a promotion, referred friends complete an activity that completes the promotion's journey for advocates and their referred friends. Records are created to track the activities of advocates and their referred friends, and to process rewards for advocates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:60%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e302">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e305">Records Created</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e308">Emails Sent</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e302 ">Advocates are rewarded after the activity that they're rewarded for is
              complete.</td>

            <td data-label="Records Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e305 ">
              <ul>
                <li>Contact—If a contact record isn’t present for the friend, a record is created
                  to track the friend’s details.</li>

                <li>Person Account—If a person account record isn’t present for the friend, a
                  record is created to track the friend’s details.</li>

                <li>Referral—The record that tracks the friend’s referral is updated and the
                  promotion stage is changed to the name of the current stage.<p>If a referral
                    record isn’t present for the friend’s referral, a record is created and
                    associated with:</p>
                  <ul>
                    <li>Friend’s contact record</li>

                    <li>Advocate’s contact record</li>

                    <li>Promotion record</li>

                    <li>Promotion Stage record that represents the promotion's fifth stage</li>

                  </ul>
                </li>

                <li>Voucher—A record is created to track the details of the voucher issued to the
                  advocate. The voucher is associated with the transaction journal that tracks the
                  activity that the advocate is rewarded for.</li>

                <li>Transaction Journal—A record is created to track the activity that the
                  advocate is rewarded for. The transaction journal is of the type Referral and
                  the subtype represents the activity that the advocate is rewarded for. The
                  transaction journal is associated with:<ul>
                    <li>Advocate’s Loyalty Program Member record</li>

                    <li>Friend’s contact record</li>

                    <li>Referral record</li>

                    <li>Promotion record</li>

                    <li>Referral program record</li>

                    <li>Voucher record</li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Emails Sent" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e308 ">Advocates get this email with the details of the reward that they
              receive—Inform Advocate About Friend's Activity</td>

          </tr>
        </tbody>
      </table>

These records are created or updated when you create a referral promotion that offers extended rewards, rewards advocates at stage 3, and referred friends at stage 5.

## Stage 3

In the third stage of the promotion advocates refer their friends. Records are created to track the activities of advocates and their referred friends, and to process rewards for advocates.

![The stages of a promotion template including when the rewards are issued and mails are sent.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_example_template.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:60%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e421">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e424">Records Created</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e427">Emails Sent</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e421 ">Advocates are rewarded after the activity that they’re rewarded for is complete.</td>

            <td data-label="Records Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e424 ">
              <ul>
                <li>Contact—A record is created for the referred friend to track the details of
                  the friend. <p>If the advocate referred their friend by using the Refer A Friend
                    widget, the Name and Email fields store the friend’s email address.</p>
                </li>

                <li>Person Account—A record is created for the referred friend to track the
                  details of the friend. <p>If the advocate referred their friend by using the
                    Refer A Friend widget, the Name and Email fields store the friend’s email
                    address.</p>
                </li>

                <li>Referral—A record is created to track the advocate’s referral of the friend.
                  The record is associated with:<ul>
                    <li>Advocate’s contact record</li>

                    <li>Friend’s contact record</li>

                    <li>Promotion record</li>

                    <li>Promotion Stage record that represents the promotion's third stage.</li>

                  </ul>
                </li>

                <li>Extended Reward—A record is created with Pending status to track the details
                  of the extended reward issued to the advocate. The extended reward is associated
                  with the transaction journal that tracks the activity that the advocate is
                  rewarded for.</li>

                <li>Transaction Journal—A record is created to track the activity that the
                  advocate is rewarded for. The transaction journal is of the type Referral and
                  the subtype represents the activity that the advocate is rewarded for. The
                  transaction journal is associated with: <ul>
                    <li>Advocate’s Loyalty Program Member record</li>

                    <li>Friend’s contact record</li>

                    <li>Referral record</li>

                    <li>Promotion record</li>

                    <li>Referral program record</li>

                    <li>Voucher record</li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Emails Sent" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e427 ">
              <ul>
                <li>Advocates get this email with the details of the reward that they
                  receive—Inform Advocate About Reward for Referring Friend</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Stage 4

In the fourth stage of a promotion, referred friends engage with the brand for the first time. Records are created and updated to track their activities.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:60%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e535">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e538">Records Created</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e541">Emails Sent</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e535 ">Advocates and their referred friends aren't rewarded.</td>

            <td data-label="Records Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e538 ">
              <ul>
                <li>Contact—If a contact record isn’t present for the friend, a record is created
                  to track the friend’s details.</li>

                <li>Person Account—If a person account record isn’t present for the friend, a
                  record is created to track the friend’s details.</li>

                <li>Referral—The record that tracks the friend’s referral is updated and the
                  promotion stage is changed to the name of the current stage. <p>If a referral
                    record isn’t present for the friend’s referral, a record is created and
                    associated with:</p>
                  <ul>
                    <li>Friend’s contact record</li>

                    <li>Advocate’s contact record</li>

                    <li>Promotion record</li>

                    <li>Promotion Stage record that represents the promotion's fourth stage</li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Emails Sent" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e541 ">
              <p>Referred friends get these emails:</p>
              <ul>
                <li>Thank Friends for Signing Up</li>

                <li>Remind Friends to Complete Activity</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Stage 5

In the fifth stage of a promotion, referred friends complete an activity that completes the promotion's journey for advocates and their referred friends. Records are created to track the activities of advocates and their referred friends, and to process rewards for friends.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:60%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e619">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e622">Records Created</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17193e625">Emails Sent</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e619 ">Friends are rewarded after the activity that they're rewarded for is
              complete.</td>

            <td data-label="Records Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e622 ">
              <ul>
                <li>Contact—If a contact record isn’t present for the friend, a record is created
                  to track the friend’s details.</li>

                <li>Person Account—If a person account record isn’t present for the friend, a
                  record is created to track the friend’s details.</li>

                <li>Referral—The record that tracks the friend’s referral is updated and the
                  promotion stage is changed to the name of the current stage.<p>If a referral
                    record isn’t present for the friend’s referral, a record is created and
                    associated with:</p>
                  <ul>
                    <li>Friend’s contact record</li>

                    <li>Advocate’s contact record</li>

                    <li>Promotion record</li>

                    <li>Promotion Stage record that represents the promotion's fifth stage</li>

                  </ul>
                </li>

                <li>Extended Reward—A record is created with Pending status to track the details
                  of the extended reward issued to the advocate. The extended reward is associated
                  with the transaction journal that tracks the activity that the advocate is
                  rewarded for.</li>

                <li>Transaction Journal—A record is created to track the activity that the
                  advocate is rewarded for. The transaction journal is of the type Referral and
                  the subtype represents the activity that the advocate is rewarded for. The
                  transaction journal is associated with:<ul>
                    <li>Friend’s contact record</li>

                    <li>Referral record</li>

                    <li>Promotion record</li>

                    <li>Referral program record</li>

                    <li>Voucher record</li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Emails Sent" class="slds-cell-wrap" style="vertical-align:top;" headers="d17193e625 ">Referred friends get this email with the details of the reward that they
              receive—Inform Friend About Activity Reward</td>

          </tr>
        </tbody>
      </table>

You can also send out communication to advocates and referred friends using WhatsApp. See [WhatsApp Setup](https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_wizard_whatsapp_setup.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)

Important If multiple advocates refer the same person, the advocate whose referral code the referred friend uses to sign up with the brand and complete their first purchase is rewarded.

## Ways to Track Referral Activities

You can set up a process to track referral activities in these ways:

- Referral Event business API—The admin or the developer can integrate the API with external systems where advocates can refer their friends or where referred friends can sign up and shop with the brand.
- Process Referral Event action—The admin or the developer can add the action to an existing business process. As part of this process, advocates can refer their friends and referred friends can sign up and shop with the brand. The action is available for admins in Flow Builder and developers can access the action as an invocable action or from Apex.