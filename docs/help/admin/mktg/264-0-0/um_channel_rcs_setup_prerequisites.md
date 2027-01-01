---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a08e584dafca1deb0e04c0885be5fe9fbc16ec8acef9d082cf59e3bbc9a64fe
title: Prepare for RCS Agent Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_setup_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_setup_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eedc96b6c49dc3a967f9289bd246f330258b93da05c25602a23c67ae3635f654
description: Before you create and launch your RCS agent, determine your regional requirements, billing category, and use case. These settings define how your agent handles data, how you’re charged, and what content you can send.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Prepare for RCS Agent Setup

Before you create and launch your RCS agent, determine your regional requirements, billing category, and use case. These settings define how your agent handles data, how you’re charged, and what content you can send.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for RCS is available in: Enterprise and Unlimited Editions for Service Cloud and Marketing Cloud Next Growth and Advanced Editions with RCS add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

## Select a Google Hosting Region

Select the Google Cloud region where Google hosts your RCS agent and manages its routing data, such as North America, Europe, or Asia Pacific. This applies to Google’s messaging infrastructure and doesn’t affect your Salesforce hosting region.

## Select a Country

The country determines the primary geographic location where your RCS agent registers and routes message traffic. For example, the United States, the United Kingdom, and India. See [Supported Countries and Compliance](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_supported_countries.htm&release=264.0.0&type=5 "RCS messaging is supported only in specific countries, each with its own connectivity and compliance requirements.") for details on which countries support RCS messaging.

## Determine Your Billing Category

Your billing category depends on how you engage with your customers. Select the category that best aligns with your agent's intended communication flow.

- **Conversational:** Best for agents that engage in multi-turn, interactive dialogues with users. Usage is billed per conversation based on a 24-hour session window.
- **Non-Conversational:** Best for agents sending one-way notifications or alerts without expecting frequent replies. Usage is billed per message.

## Identify an RCS Agent Use Case

Every RCS agent must have a defined use case. Select the use case that best matches your agent's function.

   
| Use Case | Best For... | Examples | Restrictions |
| --- | --- | --- | --- |
| One-time passwords | Secure authentication and account security | Password resets and transaction confirmation | Don't include product info, notifications, marketing offers, or general service updates. |
| Transactional | Direct updates on a customer's existing service. | Fraud alerts, shipping updates, or feedback requests | Don't include sales, promotions, discounts, or upgrades for new or existing products. |
| Promotional | Driving engagement, awareness, and sales. | Marketing offers, discounts, and abandoned cart reminders | Don't include time-sensitive transactional updates. |
| Multiuse | Conversations that blend transactional and promotional flows. | Sending a boarding pass followed by a seat upgrade offer | Don't include one-time passwords and password resets. |