---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0b4b62ddd1cdaa9cb3fce9e535086e6c0596aee1a9ff824161ed5c1a552f187
title: "Agent Topic: Offer Content Generation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/rtom_agentforce_topic_offercontentgeneration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.rtom_agentforce_topic_offercontentgeneration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2aa82493e04795240e17221d584ffebd18eef9b0317967d52e1bcd11d2d4ab5
description: Marketing managers can use the Offer Content Generation topic to instantly draft specific promotional offer assets, such as offer heading, offer body, or call-to-action (CTA) text.
products:
  - Marketing
release: "264"
---
# Agent Topic: Offer Content Generation

Marketing managers can use the Offer Content Generation topic to instantly draft specific promotional offer assets, such as offer heading, offer body, or call-to-action (CTA) text.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Agentforce, Offer Management, Salesforce Foundations, and Data Cloud.</td></tr></tbody></table>

## Topic Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">OfferContentGeneration</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">GenerateOfferContent</p>
            </td>

          </tr>
        </tbody>
      </table>

## Agent Action: Generate Offer Content

Identifies the specific type of asset requested by the user such as offer heading, offer body, or call to action text, and produces exactly one requested content. The agent also ensures that the output adheres to character limits and professional standards.

Here are a few example utterances for the action:

- Suggest an offer heading for 20% off hiking shoes.
- Write the offer body for trail running shoes that ends on Sunday.
- Give me a call to action text for booking a fitting.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_example.png)

Example

A marketing manager wants to generate an offer body for electronics sale ending Sunday.

The marketing manager launches Agentforce and enters the following utterance: Write offer body for electronics sale ending Sunday.

The agent generates the offer body following the offer, product, and occasion provided in the utterance.