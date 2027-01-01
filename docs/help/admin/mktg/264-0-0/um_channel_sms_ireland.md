---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a7c68cc22fb90b708c4f3a44a2126af35d61ad073b4b9d8681c44eabd7532cc
title: Guide for Sending SMS Messages to Ireland
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_ireland.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_ireland.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc7d3087051efd0a93c936fb9c2713e5b93306239459731a9d07e1832a248d04
description: Review the guidelines and restrictions for sending SMS messages to recipients in Ireland. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Ireland

Review the guidelines and restrictions for sending SMS messages to recipients in Ireland. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">IE</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">353</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_ireland__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_ireland__ul_yg2_sdz_4dc">
              <li>Eir Telecom</li>

              <li>Vodafone Ireland</li>

              <li>3 Ireland</li>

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
          <td class="slds-cell-wrap" style="vertical-align:top;">Maximum Message Link</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">160</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Concatenation Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Shortened URL</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Long URLs in Message</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">3 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">1 week</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Use an Ireland alphanumeric code for one-way sends that handle both marketing and transactional sends. Alphanumeric codes can't be generic and must be associated with the brand, enterprise, product, or service. These codes can only use alphanumeric characters and spaces. Make sure these codes have a minimum of 3 characters and a maximum of 11 characters. You can also use local long codes for two-way sending for marketing and transactional sends.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_important.png)

Important To make sure that your SMS messages aren't labeled as “Likely Scam” or blocked, register your alphanumeric codes in the [ComReg SMS Sender ID Registry](https://senderid.comreg.ie/) before July 2, 2025. Starting July 3, 2025, SMS messages sent from unregistered sender IDs are automatically flagged as potential scams. From October 3, 2025, these messages are blocked and won't reach recipients. For details, see the [Implementation and Communications Plan for ComReg’s SMS Sender ID Registry](https://www.comreg.ie/media/2024/12/ComReg-2497_Implementation-and-Communications-Plan-for-SMS-Sender-ID-Registry.pdf) and [the ComReg website](https://www.comreg.ie/industry/electronic-communications/nuisance-communications/sms-sender-id-registry/).

To register alphanumeric codes, follow the instructions in the [SMS Sender ID Registry Guide](https://drive.google.com/file/d/1yaAEG6rdUB7WI1oMHHEOEL3FVF1NSxLZ/view). During the registration process, assign Salesforce as the Third Party and authorize Sinch Sweden AB (reference ERAU10000802) as the Originator Participating Aggregator (OPA). After your sender IDs are approved, register them with Salesforce. Provide the list of approved sender IDs and the Sender ID Registry Account ID for your business in the format AC: SIDR-xxxxx to your account executive.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines. Ireland generally forbids content related, but not limited to, adult and gambling products and services.

## Best Practices and Compliance References

Consider using different alphanumeric codes for marketing and transactional messaging. Telecommunications in Ireland are regulated by [Commission for Communications Regulation](https://comreg.ie).