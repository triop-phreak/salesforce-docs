---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6716e0a94135a7464650d1398c9d47540163b4540af09637898c61c2d029ce98
title: Data Action Targets in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_action_target_in_customer_data_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_action_target_in_customer_data_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed5e4d362a3338eb842c4ca382ecdaf2057e704eb22059f3f46f7deb01e268e7
description: The result of a data action is triggered in a data action target. The target receives the data action in near real time. You can send a data action to a target to drive event-based orchestration.
products:
  - Data 360
release: "264"
---
# Data Action Targets in Data 360

The result of a data action is triggered in a data action target. The target receives the data action in near real time. You can send a data action to a target to drive event-based orchestration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

The supported targets are:

- Salesforce Platform Event—Send a data action to the core event bus to build a flow application based on near real-time insights generated in Data 360.
- Webhook—Send a data action to a webhook target, and protect the message integrity with a Salesforce-generated secret key. A webhook is a type of API that is event driven rather than request driven.
- Marketing Cloud Engagement—Manage event and insight driven scenarios with Engagement messaging and journey capabilities.
- Amazon Kinesis—Send change data capture events to your Kinesis data stream for downstream processing.

Data action targets created by an integration user, such as a Copy Fields enrichment, Salesforce CRM enrichment, or Data Cloud-triggered flow using Flow Builder, are read only. You can’t delete, disable, or edit these targets.

## Examples

Here are a few examples of near real-time, event-driven use cases enabled by data actions.

- Action-informed engagement
    - A customer purchases an item that’s complex to install and searches for “Installation Manual” on your website. You can send the customer an email with a how-to video or installation instructions.
- Service and support
    - A customer visits multiple troubleshooting pages in a specific time window. You can automatically log a case for the customer.
    - A customer has scheduled a service. You can send automated reminders based on upcoming service appointments.
- Financial services
    - A customer purchases a product on your website worth over $1,000. You can trigger a customer journey event.
    - You can monitor customer transactions in real-time and send immediate notifications for any fraudulent transaction.
- Account engagement
    - A customer selects several items and places them into their cart, but doesn’t purchase them. You can trigger a journey to urge the customer to complete the purchase.
    - Automatically enroll customers in promotional journeys based on spending tiers.
- Location-based engagement
    - A customer checks into a hotel. You can send the customer a journey with prompts to visit the hotel bar or check out luxury vacations and activities.
    - A customer enters a theatre. You can send an SMS with information about movies and their showtime for the day.

- **[Create a Salesforce Platform Event Data Action Target](https://help.salesforce.com/s/articleView?id=data.c360_a_data_actions.htm&release=264.0.0&type=5)**  
    Send a data action to the core event bus to build a flow application based on a trigger generated in Data 360.
- **[Create a Webhook Data Action Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_action_target_of_webhook_type.htm&release=264.0.0&type=5)**  
    Send a data action event to a webhook target and protect the message integrity with a Salesforce-generated secret key. A webhook is a type of API that’s event driven rather than request driven. The secret key validates the payload requests sent from Salesforce. The webhook transports the HTTP payload with events in the format of `DataObjectDataChgEvent`.
- **[Create an Amazon Kinesis Data Action Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_an_amazon_kinesis_data_action_target.htm&release=264.0.0&type=5)**  
    Send change data capture (CDC) events from Data 360 to an Amazon Kinesis data stream for near-real-time downstream processing.
- **[Marketing Cloud Engagement Data Action Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_cloud_data_action_targets.htm&release=264.0.0&type=5)**  
    Use data and insights to drive business metrics and reduce delay in interacting with customers with Journey Builder API events and transactional emails sent in Marketing Cloud Engagement. Automate and personalize transactions by combining Data 360 with Engagement. You can automate simple operational tasks with data-triggered email messages and journeys, maximize conversions, and minimize customer drop-off rates.