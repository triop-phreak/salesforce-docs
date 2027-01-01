---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55ca246c731c88f8b4dc098adcdd1a7fb0a6dfa8e7d224fb26340a1ddcb69540
title: Key Terms and Concepts for Personalizing Your Buyer Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_einstein_bots_setup_terms_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_einstein_bots_setup_terms_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac46d0ac19d3fdbe20554cdc84f8b885556ec8657db68255b74d5c9b68114ae1
description: Before personalizing your Buyer Assistant bot, learn how it performs tasks such as identifying who is chatting, scheduling meetings, and creating lead records for new customers.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Key Terms and Concepts for Personalizing Your Buyer Assistant

Before personalizing your Buyer Assistant bot, learn how it performs tasks such as identifying who is chatting, scheduling meetings, and creating lead records for new customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr></tbody></table>

## Omni-Channel

Omni-Channel makes it easy to prioritize and route messaging sessions to your team members. Dynamically route messaging sessions from your website to your bot and then to your team with Omni-Channel flows. Prioritize and assign messaging sessions using queues. And manage your team members’ capacity using routing configurations. Buyer Assistant bots include a pre-built queue and routing configuration that you can customize to meet your business needs.

## Flows

Flows automate your team’s repetitive business processes. You can trigger a flow to run in multiple ways, including record changes, schedules, customer interactions, or the completion of other flows. Buyer Assistant bots include several flows that you can explore and customize in Flow Builder. You can also add more to meet your business needs.

## Dialogs

Dialogs are conversation snippets that control a bot’s behavior. You can associate dialogs with dialog intents that can understand variations in customer input. Buyer Assistant bots include dialogs that handle different parts of a customer conversation, such as greeting the customer or collecting information. You can customize the included dialogs and add more to meet your business needs in the Bot Builder.

To see an overview of your bot’s conversational framework, check out the Map View. In the Bot Builder, go to the Dialogs page and click the dropdown in the header bar. Then select **Map**.

## Variables

Variables store the information that you collect from customers or output created by Salesforce. You can use them in dialog actions as inputs and outputs and in bot messages. Buyer Assistant bots include several variables that store information that is used in flows, dialogs, and other components. You can add custom variables to meet your business needs in the Bot Builder.

## Entities

Entities define what type of information are stored in variables. With entities, you can share customer information across multiple variables. Buyer Assistant bots use multiple types of entities. System entities store one of these data types: Boolean, Currency, Date, DateTime, Email Address, Number, Object, Phone Number, and Text. Boolean entities store yes or no answers. And you can create custom text entities to enforce patterns or categorize synonyms as one value in the Bot Builder.