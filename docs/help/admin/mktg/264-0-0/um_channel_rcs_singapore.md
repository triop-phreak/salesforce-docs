---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da46d64f33a39590cac9f245d36aa619fe7a773cb055eab799124c2653102f0c
title: Guide for Sending RCS Messages to Singapore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_singapore.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_singapore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31d943eb3210753633c4d5323d90913b972ea86f8bda44a5e77fff2723911535
description: Review these guidelines and requirements for using RCS (Rich Communication Services) for business messaging in Singapore. The information provided doesn't, and isn't intended to, constitute legal advice. Instead, all information is for general informational purposes only. Consult your own independent legal counsel for guidance on its use cases and applicable legal and industry requirements. RCS messaging in Singapore is regulated by local carriers and Google.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending RCS Messages to Singapore

Review these guidelines and requirements for using RCS (Rich Communication Services) for business messaging in Singapore. The information provided doesn't, and isn't intended to, constitute legal advice. Instead, all information is for general informational purposes only. Consult your own independent legal counsel for guidance on its use cases and applicable legal and industry requirements. RCS messaging in Singapore is regulated by local carriers and Google.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Enterprise and Unlimited Editions for Service Cloud AND Enterprise and Unlimited Editions for Marketing Cloud Next Growth and Advanced Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

## General Guidelines and Deliverability

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Overview</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Country</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Singapore</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ISO Code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">SG</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Region</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Asia Pacific</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Singtel, M1, StarHub, Simba</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Conversational Support</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          </tr>
        </tbody>
      </table>

## Register in the SSIR Portal

Before you start RCS registration in Singapore, register your SMS sender ID in the official SGNIC SMS Sender ID Registry (SSIR) portal.

- Register your SMS sender ID in the SGNIC portal before you request an RCS agent, whether you use the sender name for SMS traffic.
- New clients must register their company directly in the SGNIC portal. Salesforce doesn't assist with this step.
- The RCS agent name must match the SMS sender name registered in the SSIR portal. Don't use the Infobip sender name. The agent name can't exceed 11 characters, and spaces are allowed.
- After you register, SGNIC contacts you directly. When SGNIC approves the sender ID, submit the approved name for RCS registration.
- Get sender approval from Singtel first. You can complete approval for the secondary mobile network operators such as M1, StarHub, and Simba only after Singtel approves your request.
- Refer to [Infobip Letter of Authorization (LoA) and Registration Guide](https://www.infobip.com/docs/essentials/asia-registration/singapore-letter-of-authorization-loa-guidelines), [SGNIC SSIR Portal User Guide](https://www.sgnic.sg/docs/default-source/faq-pdfs/ssir-portal-user-guide.pdf?sfvrsn=d676ae25_0), and [SGNIC SMS Sender ID Registry FAQ](https://www.sgnic.sg/faq/sms-sender-id-registry) for more information.

## Hosting and Usage Rules

- Organizations in the financial sector that are bound by local regulations restricting data transfer outside Singapore must host their sender and agent in the Asia hosting region.
- Organizations in all other sectors aren't required to host in the Asia hosting region.
- International, or as-is, onboarding is limited to generic senders, which support is one-time password (OTP) use cases only.
- Wholesale and reseller onboarding isn't supported in this region.

## Required Documentation and Approvals

To submit an RCS agent for review in Singapore, provide these details.

- The official company registration document from the Accounting and Corporate Regulatory Authority (ACRA).
- A signed letter of authorization that authorizes message submission.
- A screenshot that confirms the SMS sender ID is live in the SGNIC portal. This screenshot is required for new senders.
- A publicly accessible agent functionality video that shows the complete, end-to-end user journey.
- For an agent registered for multi-use, provide two videos: one for transactional traffic and one for promotional traffic.
- Formal approval from both Google and Singtel.