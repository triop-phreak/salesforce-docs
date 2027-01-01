---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c789bd3725025fe0958588b5b9960b97ae94250374a370c08ed1e4aa3ab5ff18
title: Guide for Sending RCS Messages to France
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_france.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_france.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17f42acfa8a0018fd7c35f787c627d752f4378281eb8abd86ec533e224d506b7
description: Review these guidelines and requirements for using RCS (Rich Communication Services) for business messaging in France. The information provided doesn’t, and isn’t intended to, constitute legal advice. Instead, all information is for general informational purposes only. Consult your own independent legal counsel for guidance on its use cases and applicable legal and industry requirements. RCS messaging in France is regulated by local carriers and Google.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending RCS Messages to France

Review these guidelines and requirements for using RCS (Rich Communication Services) for business messaging in France. The information provided doesn’t, and isn’t intended to, constitute legal advice. Instead, all information is for general informational purposes only. Consult your own independent legal counsel for guidance on its use cases and applicable legal and industry requirements. RCS messaging in France is regulated by local carriers and Google.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Enterprise and Unlimited Editions for Service Cloud AND Enterprise and Unlimited Editions for with Marketing Cloud Next Growth and Advanced Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

## General Guidelines and Deliverability

 
| Overview |   |
| --- | --- |
| Country | France |
| ISO Code | FR |
| Region | Europe |
| Major Carriers | Orange, SFR, Bouygues Telecom, Free Mobile, Lycamobile |
| Conversational Support | Yes |

## Carrier-Specific Requirements

When provisioning your RCS agent in France, specific carriers require other technical or legal verification.

 
| Carrier | Requirements |
| --- | --- |
| Bouygues | Adhere to specific messaging time windows for all promotional traffic to remain compliant with local regulations. |
| Free Mobile | The RCS agent name must exactly match your company’s registered legal brand name. |
| SFR | Adhere to specific messaging time windows for all promotional traffic and reply in French to a verification email sent by the carrier. |

## RCS Agent Requirements

To submit your agent for review, you must provide this information.

- **Brand Name**: Use your company's official, legal business name. It must match your registered French tax identification numbers (SIREN and SIRET).
- **Website**: Providing a company website URL is mandatory.
- **Designated Contact Email**: Provide an individual business email address for your brand's designated contact by using the format firstname.lastname@brand.com. Free webmail domains such as Gmail aren't accepted.
- **Support Contact**: If you provide a customer support email address or phone number, your team must be able to respond to inquiries in French. Local mobile carriers test this support channel during launch validation.
- **Opt-In Details**: Provide a screenshot or website URL of the opt-in flow showing how the user consents to receive your RCS communications, and include a plain-text summary of the opt-in steps.
- **Agent Functionality Video**: Provide a publicly accessible video link that demonstrates the complete user journey. Include welcome message, message examples, opt-out instructions, and the STOP keyword response.
- **Premium Rate Disclosure**: If the phone number used for the agent display is a premium rate number, you must clearly indicate the pricing in the phone number label.
- **Traffic Type**: Select whether your messaging traffic is promotional, transactional, or multi-use. If you select multi-use, include template samples for both promotional and transactional message categories to avoid approval delays.

## Messaging Traffic Support

Carriers in France strictly monitor message types to protect consumers. Messaging traffic is classified as promotional, transactional, and multi-use.

You can only use multi-use if you can enforce the local Allowed Sent Time Window (MON - SUN: 08:00:00 - 21:30:00; CEST). On a multi-use agent, this blockout window applies to all traffic, including transactional messages. If you can’t enforce these time windows or send transactional messages outside of them, register separately for promotional and transactional traffic.

## Restricted Content

Prohibited content includes:

- Content that violates the Acceptable Use Policy or Messaging Policy
- Content that violates Google's Acceptable Use Policy
- Spam, fraudulent content, and deceptive programs