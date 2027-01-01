---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92c2bfb31a5ee54d65015ab41a5e6269d54a2843b98cfbe3a179e33b012478fe
title: Guide for Sending SMS Messages to Saudi Arabia
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_saudi_arabia.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_saudi_arabia.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2319a57b48f2dece24e5b93ac29ef8147766fdc649337e1ae1a10d906ca261ac
description: Review the guidelines and restrictions for sending SMS messages to recipients in Saudi Arabia. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Saudi Arabia

Review the guidelines and restrictions for sending SMS messages to recipients in Saudi Arabia. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">SA</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">966</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_saudi_arabia__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_saudi_arabia__ul_yg2_sdz_4dc">
              <li>STC</li>

              <li>Mobily</li>

              <li>Zain KSA</li>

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

          <td class="slds-cell-wrap" style="vertical-align:top;">160 GSM 03.38 characters or 70 Unicode characters</td>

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

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">4–6 weeks</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Use a custom alphanumeric code with an international long code set up for one-way sending. This code supports both marketing and transactional sends. Manage opt-outs with a web link or customer preference center. Alphanumeric codes must be associated with the brand, enterprise, product, or service. These codes can include only alphanumeric characters or spaces. Local carriers must approve and allowlist all alphanumeric code requests. Use different codes for marketing and transactional sends. Otherwise, messages and codes are blocked. Marketing alphanumeric codes end with the suffix AD and have a limit of 11 GSM characters. Transactional alphanumeric codes must include 3 to 11 GSM characters.

International enterprises must include a copy of the trade or business license, certificate of incorporation, or similar document that's been valid for at least one month. Local enterprises with headquarters in Saudi Arabia must include a local trade license, delegation letters and KSA agreements attested to by the local Chamber of Commerce, a proof contract, and a copy of the Local Kingdom of Saudi Arabia trade license that's valid for at least one month. All enterprises must also include copies of any trademark certificates. Print all letters on corporate letterhead, then sign, date, and rubber-stamp them.

Local carriers must allowlist all URLs in messages sent over international routes. Locally registered alphanumeric codes don't need to register URLs. Domains in the URL must be associated with the enterprise, brand, product, or service. Register each URL and domain and make sure it's working so they can be validated.

Send marketing messages from 8 AM to 9 PM (GMT+03:00), and Fridays from noon to 9 PM (GMT+03:00).

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines. Saudi Arabia generally forbids content related, but not limited to, these products and services:

- Adult
- Alcohol
- Drugs
- Gambling
- Politics
- Tobacco

## Best Practices and Compliance References

Telecommunications in Saudi Arabia are regulated by [Communications, Space, and Technologu Commission](https://cst.gov.sa).