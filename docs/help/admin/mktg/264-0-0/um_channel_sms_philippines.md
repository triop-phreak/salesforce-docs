---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2f4f91bf2c0782b0ba72e68d6dff4537d7cdb153f4815e500ab833cd5892116
title: Guide for Sending SMS Messages to the Philippines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_philippines.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_philippines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9fa3cc0627d7e3d8756c03375a8fda44eec5e8d43f5a8c1f9023247da0620aa
description: Review the guidelines and restrictions for sending SMS messages to recipients in the Philippines. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to the Philippines

Review the guidelines and restrictions for sending SMS messages to recipients in the Philippines. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">PH</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">63</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_philippines__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_philippines__ul_yg2_sdz_4dc">
              <li>Global Telecom</li>

              <li>Smart</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Unicode Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Maximum Message Length</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">160</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Concatenation Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Shortened URLs</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Long URLs in Message</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes, but all links must be preregistered before sending</td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric sender ID</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes (Inbound MO only)</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">No (Inbound MO only)</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">2 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">1 week</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Use a custom alphanumeric sender ID with an international long code set up for one-way sending. Manage opt-outs with a local long code. Alphanumeric sender IDs must be associated with the brand, enterprise, product, or service. These sender IDs can include only alphanumeric characters or spaces. Local carriers must approve and allowlist all requests before deployment. Your code is deactivated if you don't use it to send messages for three months.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_important.png)

Important Due to increased spam and fraud, two-way support on PH long codes is no longer available. Local long codes now only support inbound (MO) SMS. All outbound (MT) messages from numeric long codes are blocked. Therefore, conversational use cases aren't supported. While long codes can still receive STOP and HELP requests, the system can’t send a confirmation text response.

Use a local long code to manage STOP and HELP requests for alphanumeric code sends. Include a call-to-action message by using the local long code number in the alphanumeric sends.

Register your codes with letters of authorization, a general information sheet demonstrating local ownership, and trademark certificates for alphanumeric sender IDs that differ from your enterprise name.

Banks and financial services must also include a local trade license and a regulatory industry license.

All messages must contain your company, brand, or service name at the beginning of that message. Include an opt-out call to action at the end of the message.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines. The Philippines generally forbid content related, but not limited to, these products and services:

- Adult
- Alcohol
- Drugs
- Gambling
- Politics
- Money Lending
- Peer-to-peer and OTT
- Tobacco

Send all marketing messages from Monday through Friday 7 AM to 7 PM and Saturday 8 AM to 3 PM (GMT+08:00). Don't send marketing messages on Sundays and public holidays.

## Best Practices and Compliance References

Telecommunications in the Philippines are regulated by [National Telecommunications Commission (NTC).](http://htc.gov.ph)