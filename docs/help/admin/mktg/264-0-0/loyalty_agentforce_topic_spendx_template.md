---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd31523a5c19af5547e3ce0dcbb07821b882aa2e84cf7d97e73df92656ce9d27
title: "Agent Topic: Promotion With Spend X Rule"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/loyalty_agentforce_topic_spendx_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.loyalty_agentforce_topic_spendx_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7076a41f6814fd0af93efc54067502d70e77a4e508bb5ff79d7edd7df4cac42d
description: Marketing managers can use the Promotion With Spend X Rule topic to create and update promotions that reward customers for placing orders worth a specific amount.
products:
  - Marketing
release: "264"
---
# Agent Topic: Promotion With Spend X Rule

Marketing managers can use the Promotion With Spend X Rule topic to create and update promotions that reward customers for placing orders worth a specific amount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Agentforce, Real-Time Offer Management, Salesforce Foundations, and Data Cloud.</td></tr></tbody></table>

## Topic Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">PromotionWithSpendXRule</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_loyalty_pricing_promotion.htm&amp;language=en_US" target="_blank">Create or Update Pricing
                  Promotion</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_loyalty_spendx_template.htm&amp;language=en_US" target="_blank">Create or Update Promotion Using a Spend X
                  Template</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_loyalty_pricing_limits.htm&amp;language=en_US" target="_blank">Add or Update Limits in Pricing
                  Promotion</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Agent Action: Create or Update Pricing Promotion

Gathers information about the pricing promotion that the marketing managers wants to create or update. The output includes the details of the promotion that was created or updated.

Here are a few example utterances for the action:

- Make a Spend X promotion called Wardrobe Refresh Sale. It's for all customers, starting Feb 5, 2025, at midnight, and ending Dec 31, 2025, at noon.
- Create a Buy X promotion 'Active wear Attack', set the eligible campaign to 'Black Friday Deals and eligible segments to 'New Subscribers.
- Create a promotion titled Carry More Saver. Add the description 'Buy Mocha for $194.89 from the Beverages catalog and receive a 9.99% unit price discount on Mocha'. Set the eligible customer events to Customer Birthday.

## Agent Action: Create or Update Promotion using a Spend X Template

Gathers information about the promotion that the marketing manager wants to create or update for rewarding customers based on their order value. The output includes the details of the promotion that was created or updated.

Here are a few example utterances for the action:

- Create line promotion 'Spring Promotion'. Promotion starts on March 1, 2025 and rewards 10% off on apparel category when total spend is between $100 and $200. Promotion description is 'Get 10% off on apparel when total spend is between $100 and $200 this Spring'.
- Create unit promotion 'Spring Promotion Bonanza'. Promotion starts on 1st March this year and rewards 10% off on Red Shirt when total spend is greater than $100.
- Run a cart promotion named 'March Madness Discount' that starts on March 1, 2025 and offers a 10% discount on all purchases over $100.

## Agent Action: Add or Update Limits in Pricing Promotion

Gathers information about the limits that the marketing managers wants to add or update in a pricing promotion. The output includes details of the limits added or updated for the pricing promotion.

Here are a few example utterances for the action:

- Update the 'Season Buy Out Sale',to add an overall limit of 500 vouchers and a per-customer limit of 1 voucher.
- I need to add limits to the 'Winter Sale' promotion. The promotion should have an overall limit of 500 redemptions and a per-customer limit of 1 redemption.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_example.png)

Example

A marketing manager at Cloud Kicks wants to create a promotion named 'Summer Savings' starting on June 1, 2025 that rewards customers for placing orders worth a specific amount. This promotion offers a 20% discount on all items in the cart when the total spend is $100 or more.

The marketing manager launches Agentforce and enters the following utterance: Create a promotion named Summer Savings using Spend X template. This promotion is eligible for the cart and offers a 20% discount when the total spend is $100 or more.

The agent generates the promotion with the specified details. You can enhance your promotion by adding additional detailed eligibility criteria, limits, and rewards.