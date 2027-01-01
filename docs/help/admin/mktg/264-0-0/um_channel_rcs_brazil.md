---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7eb426e8b59aec36c2624e78d2abdbd320dcf02b6fad558d80a988de727a5c4
title: Guide for Sending RCS Messages to Brazil
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_brazil.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_brazil.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8a78995947e288cd3472059a95729e54759b5edfb2b848de83fb562b48ee07a
description: Review the requirements and restrictions for using Rich Communication Services (RCS) to send business messages to customers in Brazil. The information provided doesn't, and isn't intended to, constitute legal advice. Instead, all information is for general informational purposes only. Consult your own independent legal counsel for guidance on its use cases and applicable legal and industry requirements. RCS messaging in Brazil is regulated by local carriers and Google.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending RCS Messages to Brazil

Review the requirements and restrictions for using Rich Communication Services (RCS) to send business messages to customers in Brazil. The information provided doesn't, and isn't intended to, constitute legal advice. Instead, all information is for general informational purposes only. Consult your own independent legal counsel for guidance on its use cases and applicable legal and industry requirements. RCS messaging in Brazil is regulated by local carriers and Google.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Enterprise and Unlimited Editions for Service Cloud AND Enterprise and Unlimited Editions for Marketing Cloud Next Growth and Advanced Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

## General Guidelines and Deliverability

 
| Overview |   |
| --- | --- |
| Country | Brazil |
| ISO Code | BR |
| Region | LATAM |
| Major Carriers | Claro, TIM, Vivo |
| Conversational Support | Yes |

## RCS Agent Requirements

RCS messaging in Brazil requires validation and authorization to ensure brand legitimacy and compliance with local operator policies and Google RBM standards. Providing complete documentation during the initial submission reduces approval times and prevents rejection during carrier review.

Brazil requires a Chain Brand Approval to verify the relationship between the brand and the messaging provider. You must provide two separate authorization documents from the brand to the reseller or partner, and one from the reseller to the messaging provider. The authorization documents must include:

- Agent name, logo, banner image, and description.
- The brand's CNPJ (Brazilian Tax ID).
- URLs for the Terms of Service and Privacy Policy.
- A contact name and email that matches your RCS registration form.
- Also, submit screenshots demonstrating your messaging flow in Portuguese.
    
    - A realistic example of the campaign message your brand plans to send, written in Portuguese.
    - A screenshot showing the user sending an opt-out keyword. `SAIR` is the standard keyword in Brazil, though `PARE`, `CANCELAR`, or `STOP` are also accepted.
    - An automated opt-out reply in Portuguese confirming that the user has been unsubscribed.

## Industry-Specific Requirements

Certain industries are subject to additional restrictions and requirements.

- Confirm if your brand has an ongoing operator commercial contract and if all resellers or aggregators have valid SMS or RCS contracts to ensure agent approval.
- For debt collection messaging sent on behalf of a third party, provide a signed agreement, an official authorization email, or a completed Brand Approval form.
- Telecom operators shouldn't promote competing services. Usage is restricted to billing notifications, invoice reminders, and customer service for their own products.
- For a wholesale or reseller model, provide mandatory chain brand approval and clearly identify the operating partner.

## Restricted Content

You're responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines. Brazil generally forbids content related, but not limited to, these products and services:

- Adult
- Alcohol
- Gambling
- Politics
- Religion