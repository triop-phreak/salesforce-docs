---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9561582db8a9adef4685f2f5efc63c987e1df9215047e5f1a8ca0bcb0ca72e56
title: Guide for Sending RCS Messages to India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_india.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_india.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fb9b2fc723af75a90c35c963112e5f70b7cecad19139b5a4f6642731b9bc512
description: Review these guidelines and requirements for using RCS (Rich Communication Services) for business messaging in India. The information provided doesn't, and isn't intended to, constitute legal advice. Instead, all information is for general informational purposes only. Consult your own independent legal counsel for guidance on its use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending RCS Messages to India

Review these guidelines and requirements for using RCS (Rich Communication Services) for business messaging in India. The information provided doesn't, and isn't intended to, constitute legal advice. Instead, all information is for general informational purposes only. Consult your own independent legal counsel for guidance on its use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Enterprise and Unlimited Editions for Service Cloud AND Enterprise and Unlimited Editions for Marketing Cloud Next Growth and Advanced Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

## General Guidelines and Deliverability

 
| Overview |   |
| --- | --- |
| Country | India |
| ISO Code | IN |
| Region | Asia Pacific |
| Major Carriers | Vodafone India, Reliance Jio |
| Conversational Support | Yes |

## RCS Agent Requirements

To submit your agent for review, provide this information.

## Basic Agent and Hosting Region Requirements

- Set your agent's data storage and operating region to Asia Pacific.
- The agent name must clearly reflect the brand or company name the agent represents so end users can recognize the official source.
- Submit your company's Goods and Services Tax (GST) certificate. Government bodies, trusts, educational institutes, other organizations that don't have a GST certificate must submit a Certificate of Incorporation instead.
- Provide an individual's business email address connected to the company domain, for example firstname.lastname@brand.com. Free mail services like Gmail aren't accepted.
- Provide the privacy policy and terms of service links that belong to the brand or company you’re registering.

## Compliance Proof and Video Validation

- Provide a screenshot of the opt-in form used to collect consent. To be valid, the opt-in form must include phrases like messages, SMS messages, or promotional or informational messages via mobile phones. If these phrases aren't included in the opt-in form, add them to the Terms of Service, and link the opt-in form to the Terms of Service.
- Provide a recorded video demonstrating the actual use-case flow. The video must show the active website, terms of service, privacy policy links, and functioning START and STOP keyword responses.

## Brand Activation and Email Verification

Your brand point of contact must monitor their inbox for a verification email from the provider (VIL or JIO) and reply with the exact approval statement outlined in the message body to move the agent to a live status.

## Carrier-Specific Requirements

When provisioning your RCS agent in India, you can select your preferred provider. Specific carriers require other technical or legal verification.

 
| Carrier | Requirements |
| --- | --- |
| Vodafone India (VIL) | Template registration is mandatory before sending messages. Senders must submit a minimum of two company registration documents. |
| Reliance JIO (RJIO) | Template registration and document submission aren’t mandatory. |

## Traffic Support

Indian providers support local and international traffic routing based on these definitions.

- **Local traffic**: Domestic-to-Domestic messaging, and International-Origin-to-India-Destination messaging.
- **International (INTL) traffic**: India-Origin-to-International-Destination messaging.
- **Supported categories**: Senders can deploy Transactional, Promotional, and One-Time Password (OTP) traffic. **India doesn't support multi-use campaigns**. For more information on Google's India specific recommendations, see [Business Rules for India](https://developers.google.com/business-communications/rcs-business-messaging/guides/learn/agent-use-cases#india).

## Restricted Content

RCS templates containing these content categories are strictly prohibited.

- Counterfeit goods
- Dangerous products or services
- Products or services that support dishonest behaviors
- Dangerous or derogatory content
- Shocking content
- Capitalizing on sensitive events
- Animal cruelty
- Adult content
- Tobacco
- Political content
- Hate and violence
- Unauthorized content
- Firearms, weapons, or ammunition