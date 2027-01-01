---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4bb559074209965547d245007a85860183141775138e322ea540ce0bd12fae4
title: "Agent Topic: Offer List"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/rtom_agentforce_topic_offerlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.rtom_agentforce_topic_offerlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c74191891cea89eb5f0258393f97b8144c3b668322731434a5273f23277d4101
description: Marketing managers can use the Offer List topic to retrieve, filter, and view specific offers in a list by using criterias, such as Data Cloud segments, promotions, product, categories, specific channels, or time ranges.
products:
  - Marketing
release: "264"
---
# Agent Topic: Offer List

Marketing managers can use the Offer List topic to retrieve, filter, and view specific offers in a list by using criterias, such as Data Cloud segments, promotions, product, categories, specific channels, or time ranges.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">OfferList</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">GetOffers</p>
            </td>

          </tr>
        </tbody>
      </table>

## Agent Action: Get Offers

Gets a list of offers that are sorted based on criteria fetched from the user conversation. The agent can filter offers based on a wide variety of parameters including offer name, Data Cloud segment name, channel, product, category, and start and end date.

Here are a few example utterances for the action:

- Get all the offers starting between Jan 2025 and March 2025.
- Show me the offers that are activated and have WhatsApp channel in the last 1 month.
- Can you give me details of my last offer on Shoes category for Hiking Enthusiasts.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_example.png)

Example

A marketing manager at Cloud Kicks wants to find all offers that are running on the email channel for the 'male above 30' segment during the first half of 2025.

The marketing manager launches Agentforce and enters the following utterance: Get all the offers with segment name Males greater than 30, associated with email, active between Jan 2025 and June 2025.

The agent extracts the channelName, segmentName, and startDateTime range from the utterance and validates that the dates are in the correct chronological order. Then presents a formatted list of offers that match the details.