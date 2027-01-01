---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e333aaab277041c77e63997bfd1a735655b24bfd78d19840ce54fe091291e11
title: Offer Gift Cards to Advocates and Friends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_extend_gift_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_extend_gift_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57c689dcaf40d039ceaba74382ec11eb7592507d31f5c1bc2a635a9fb5fc95c4
description: Integrate Referral Marketing with gift card solutions to offer your advocates and their referred friends gift cards instead of vouchers.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Offer Gift Cards to Advocates and Friends

Integrate Referral Marketing with gift card solutions to offer your advocates and their referred friends gift cards instead of vouchers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

Here’s the suggested solution to offer gift cards as referral promotion rewards:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18735e77">Sequence</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18735e80">Step</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18735e83">Reason</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e77 ">1</td>

            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e80 ">Create a voucher definition with the name of the gift card that you want to
              offer as a reward.</td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e83 ">The company can store the details of the gift card in the org.</td>

          </tr>
          <tr class="">
            <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e77 ">2</td>

            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e80 ">
              <p>Create a referral promotion and select the reward as the voucher definition you
                created for the gift card.</p>
              <p style="margin-bottom:0;">Rebrand your promotion emails to replace references to
                vouchers with gift cards. For example, you can replace a voucher expiration date
                with a gift card’s expiration date.</p>
            </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e83 ">Advocates and their referred friends always receive the right communication and
              reward.</td>

          </tr>
          <tr class="">
            <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e77 ">3</td>

            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e80 ">Activate the referral promotion.</td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e83 ">
              <p>Automated processes send the promotion’s emails to your advocates and their
                referred friends.</p>
              <p style="margin-bottom:0;">Based on when the promotion rewards the advocates and their
                friends, vouchers are issued and stored in the org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e77 ">4</td>

            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e80 ">
              <p>Create a custom process that triggers the gift card system to issue the gift
                card to the advocate or their friend when the voucher is issued.</p>
              <p style="margin-bottom:0;">You can use
                services like Salesforce Flows or Apex to create a real-time process or a batch
                process.</p>
            </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e83 ">The company can store a record of each voucher that the company issues.</td>

          </tr>
          <tr class="">
            <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e77 ">5 (optional)</td>

            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e80 ">Create a custom process in your gift card solution that sets the status of a
              voucher to Redeemed in the Salesforce org after the advocate or friend uses the
              voucher’s corresponding gift card.</td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d18735e83 ">Marketing managers and business executives can keep a track of the number of
              gift cards that are used.</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip Salesforce recommends bringing your gift card data into Salesforce to leverage the power of CRM Analytics. With the redeemed gift card data, you can use Referral Marketing’s analytics dashboards to track key data such as users that have redeemed gift cards and promotion liability. If you keep your gift card data in your gift card solution, you must constantly sync data between Salesforce and your gift card solution for reporting. If you have CRM Analytics Growth or CRM Analytics Plus, you can create custom objects to store gift card data and create custom reports and dashboard based on your company’s needs.

![Workflow to integrate Referral Marketing with gift card solutions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_extend_gift_card_design_time.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example Here’s how a referral promotion that rewards friends for signing up issues a gift voucher after a friend signs up.

![Workflow of how gift card are issued and maanged.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_extend_gift_card_run_time.png)