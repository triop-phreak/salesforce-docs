---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d47c037acbf92777467b3f3931e63e9097ae157801c86e3dc2c16a02438d19b6
title: How Activities are Tracked in B2B Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_config_acitvity_track.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_config_acitvity_track.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b9646922b41d50714c3308cce0168e0c8064c7afead8cb63fbb5757046146e1
description: A referral promotion must track activities that advocates and their referred parties complete through the promotion's stages. For activities in each stage, a set of records is created or updated.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Activities are Tracked in B2B Referral Management

A referral promotion must track activities that advocates and their referred parties complete through the promotion's stages. For activities in each stage, a set of records is created or updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

Understand the records created or updated when you create a referral promotion with the Refer a Lead promotion template.

## Stage 3

In the third stage of a promotion, records are created to track the activities of advocates and their referred party based on whether advocates and their referred party are rewarded. In most promotions, advocates refer businesses at this stage.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22882e99">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22882e102">Records Created</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d22882e99 ">Advocates and their referred parties aren't rewarded.</td>

            <td data-label="Records Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d22882e102 ">
              <ul>
                <li>Lead—A record is created for the referred party as a potential business
                  customer.</li>

                <li>Referral—A record is created to track the advocate’s referral of the referred
                  party. The record is associated with:<ul>
                    <li>Advocate’s account record</li>

                    <li>Referred Party’s lead record</li>

                    <li>Promotion record</li>

                    <li>Promotion Stage record that represents the promotion's third stage</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Stage 4

In the fourth stage of a promotion, records are created to track the activities of advocates and their referred parties based on whether advocates and their referred parties are rewarded. In most promotions referred parties qualify and an opportunity record is created.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22882e165">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22882e168">Records Created</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d22882e165 ">Advocates and their referred parties aren't rewarded.</td>

            <td data-label="Records Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d22882e168 ">
              <ul>
                <li>Opportunity: When the lead qualifies, an opportunity record is created for the
                  referred party to track them as a potential business client.</li>

                <li>Account: A record is created for the referred party to track the details of
                  the referred party.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Stage 5

In the fifth stage of a promotion, records are created to track the activities of advocates and their referred parties based on whether they are rewarded. In most promotions, the referred parties become customers of the company, and the opportunity is closed, completing the promotion's journey for both the advocates and their referred parties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22882e217">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22882e220">Records Created</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d22882e217 ">Advocates and their referred party are rewarded after the activities that
              they’re rewarded for are complete.</td>

            <td data-label="Records Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d22882e220 ">
              <ul>
                <li>Voucher for advocate—A record is created to track the details of the voucher
                  issued to the advocate. The voucher is associated with the transaction journal
                  that tracks the activity that the advocate is rewarded for.</li>

                <li>Extended reward for advocate—A record is created to track the details of the
                  extended reward issued to the advocate. The extended reward is associated with
                  the transaction journal that tracks the activity that the advocate is rewarded
                  for.</li>

                <li>Transaction Journal for advocate's activity—A record is created to track the
                  activity that the advocate is rewarded for. The transaction journal is of the
                  type Referral and the subtype represents the activity that the advocate is
                  rewarded for. The transaction journal is associated with:<ul>
                    <li>Advocate’s Loyalty Program Member record</li>

                    <li>Referred Party' lead or account record</li>

                    <li>Referral record</li>

                    <li>Promotion record</li>

                    <li>Referral program record</li>

                    <li>Voucher record</li>

                  </ul>
                </li>

                <li>Voucher for referred party—A record is created to track the details of the
                  voucher issued to the referred business. The voucher is associated with the
                  transaction journal that tracks the activity that the referred party is rewarded
                  for.</li>

                <li>Extended reward for referred party—A record is created to track the details of
                  the extended reward issued to the referred business. The extended reward is
                  associated with the transaction journal that tracks the activity that the
                  referred party is rewarded for.</li>

                <li>Transaction Journal for referred party's activity—A record is created to track
                  the activity that the referred party is rewarded for. The transaction journal is
                  of the type Referral and the subtype represents the activity that the referred
                  party is rewarded for. The transaction journal is associated with:<ul>
                    <li>Referred Party's account record</li>

                    <li>Referral record</li>

                    <li>Promotion record</li>

                    <li>Referral program record</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)

Important If multiple advocates refer the same business, the advocate whose referral code the referred party uses to sign up with the brand is rewarded.

## Ways to Track Referral Activities

You can track referral activities with Process Referral Event action. The admin or the developer can add the action to an existing business process. As part of this process, advocates can refer business and referred business can become customers of the company. The action is available for admins in Flow Builder or through Connect API and developers can access the action as an invocable action or from Apex.