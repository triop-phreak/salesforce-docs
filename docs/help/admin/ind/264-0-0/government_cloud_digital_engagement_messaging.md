---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bae9bda88555614507f5d5654abc74d7056cc6a6642b8a07da503d4c541badb
title: Digital Engagement and Enhanced Messaging for Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_digital_engagement_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_digital_engagement_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f38276b0a64a8f30b5918a00e30ae527e937c9155968c4b7758a36104e35585
description: Connect with your constituent base across multiple channels with Digital Engagement and Enhanced Messaging in Salesforce Government Cloud. Provide a rich and efficient conversation experience on platforms such as WhatsApp, Facebook Messenger, and SMS to streamline communication and increase engagement.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Digital Engagement and Enhanced Messaging for Government Cloud

Connect with your constituent base across multiple channels with Digital Engagement and Enhanced Messaging in Salesforce Government Cloud. Provide a rich and efficient conversation experience on platforms such as WhatsApp, Facebook Messenger, and SMS to streamline communication and increase engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Enhanced Messaging in Service Cloud provides a rich, efficient conversation experience for customers, support agents, and supervisors. Use the messaging channels your stakeholders prefer to reduce response times and improve service quality.

Digital Engagement experiences in Government Cloud lets government agencies and other public sector organizations connect with their stakeholders across multiple channels.

Salesforce supports a variety of messaging channels.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Beginning in June 2025, Messaging for In-App and Web is changing its name to Enhanced Chat. During this transition, you can possibly see references to both names in our documentation. We wish we could magically update the name everywhere at once, and we thank you for your patience as we evolve.

 
| Channel Type | Description |
| --- | --- |
| Enhanced Chat | Personalize customer messaging experiences from your website or mobile app. |
| WhatsApp, Facebook Messenger, Apple Messages for Business, and SMS channels | Support customers on the channels they're most comfortable with—all from one browser tab. |

## Channel Provisioning and Message Delivery for Government Cloud

After you enable Digital Engagement, your instance calls the channel provisioning service, which runs in the public Salesforce environment. The provisioning service creates channels in the channel you've chosen. After the channels are provisioned, your Salesforce instance connects to the channels for message delivery and analytics.

![A flowchart illustrating a three-step Digital Engagement and Messaging process for Government Cloud.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/government_cloud/images/256_industries_digital_engagement_and_messaging.png)

## Compliance for Digital Engagement and Enhanced Messaging Products

Digital Engagement and Enhanced Messaging in Government Cloud Plus are approved for Federal Risk and Authorization Management Program (FedRAMP) High and Department of Defense (DoD) Impact Level (IL) 5 authorized.

## Considerations and Limitations

Before you use Digital Engagement and Enhanced Messaging in Government Cloud, review features such as Compliance Boundary and Einstein Bots.

Compliance Boundary

To understand the compliance status of Enhanced Messaging products, it’s important to distinguish between the Salesforce services that are FedRAMP-compliant versus the messaging channels. Messaging channels are different platforms or methods customers use to communicate with your business. These channels include SMS, WhatsApp, Facebook Messenger, and Apple Messages for Business, which are outside the Salesforce authorization boundary. Before you use these products, make sure they meet your agency’s or your organization's compliance requirements.

Einstein Bots

Digital Engagement includes 25 credits for Einstein Bots, which haven't been reviewed by FedRAMP. Make sure this product meets your agency's requirements. To enable Einstein Bots, [create a support case](https://help.salesforce.com/s/articleView?id=005167035.htm&type=5&language=en_US).

## Digital Engagement and Enhanced Messaging Features

Digital Engagement and Enhanced Messaging products and features available to Government Cloud customers.

  
| Product / Feature | Government Cloud Plus | Government Cloud Plus - Defense |
| --- | --- | --- |
| Digital Engagement | Yes | Yes |
| Digital Engagement Short Code | Yes | Yes |
| Broadcast Messaging | Yes | No |
| Einstein Bots | Interoperable | No |
| Additional SMS Conversations | Yes | Yes |
| Additional WhatsApp Conversations | Yes | Yes |
| Agentforce Self Service Login | No | No |
| Configuration Management Database (CMDB) Enterprise | Yes | No |
| Contact Center Voice Credits | No | No |
| Conversations | No | No |
| Commerce GMV | No | No |
| Customer Experience Intelligence Signal | No | No |
| Data 360 Profiles | Yes | No |
| Data Cloud Real-time Profile | Yes | Yes |
| Data Services Credits | Yes | No |
| Data Storage Allocation | Yes | Yes |
| Dynamic Revenue Orchestration | No | No |
| Einstein Requests | No | No |
| Flex Credits | Yes | Yes |
| Informatica Processing Unit | No | No |
| IT Hardware Assets | Yes | No |
| Mule Credits | No | No |
| MuleSoft Automation Credits 3.0 | Yes | No |
| Platform Login and Dev Credits | Yes | Yes |
| Revenue Cloud Gross Merchandise Value (GMV) | No | No |
| Revenue Cloud Price Per Order (PPO) | No | No |
| Salesforce Message Credits - Email | Yes | Yes |
| Salesforce Message Credits - Mobile App | No | No |
| Salesforce Message Credits - Partner Connect | No | No |
| Salesforce Message Credits - RCS | No | No |
| Salesforce Message Credits - SMS | Yes | No |
| Salesforce Message Credits - WhatsApp | Yes | No |
| Salesforce Personalization Credits | Yes | Yes |
| Bring Your Own Channel for Messaging | Yes | No |
| Bring Your Own Channel for CCaaS | Yes | No |
| Bring Your Own Bot | Yes | No |

#### See Also

- [Government Cloud Available Products and Features](https://help.salesforce.com/s/articleView?id=000396813&type=1&mode=1&language=en_US)
- [What’s Service Cloud Messaging?](https://help.salesforce.com/s/articleView?id=service.messaging_introduction.htm&type=5&language=en_US)
- [Provide Conversation Support with Messaging in Service Cloud](https://help.salesforce.com/s/articleView?id=service.livemessage_intro.htm&type=5&language=en_US)
- [_Trailhead:_ Salesforce Messaging](https://trailhead.salesforce.com/content/learn/modules/salesforce-messaging)
- [Add Flexibility and Power with Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5&language=en_US)