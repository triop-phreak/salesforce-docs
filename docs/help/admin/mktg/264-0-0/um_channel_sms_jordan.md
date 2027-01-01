---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18f5c342cd2aa867e4427ed4281200c1bb5e0367d51b2646cd31b46b10d3699d
title: Guide for Sending SMS Messages to Jordan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_jordan.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_jordan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 828fa9fa02787b73d38d02ae52b1b9aa2b728199e69d9c93314c836affeb5017
description: Review the guidelines and restrictions for sending SMS messages to recipients in Jordan. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Jordan

Review the guidelines and restrictions for sending SMS messages to recipients in Jordan. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">JO</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">962</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_jordan__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_jordan__ul_yg2_sdz_4dc">
              <li>Zain Jordan</li>

              <li>Orange Jordan</li>

              <li>Umniah Jordan</li>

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

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Long URLs in Message</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">2 weeks</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Use a custom alphanumeric code with an international long code set up for one-way sending. This code supports both marketing and transactional sends. Manage opt-outs with a web link or customer preference center. Alphanumeric codes must be associated with the brand, enterprise, product, or service. These codes can include only alphanumeric characters or spaces. Local carriers must approve and allowlist all alphanumeric code requests. Use different codes for marketing and transactional sends. Otherwise, messages and codes are blocked. Marketing alphanumeric codes begin with the prefix ADV and have a limit of 11 GSM characters (including the prefix). Transactional alphanumeric codes must include 3 to 11 characters.

Local enterprises with headquarters in Jordan must include a local trade license that's valid for at least a month. Major brands may require additional documentation.

Send marketing messages from 8 AM to 9 PM (GMT+03:00) on weekdays. Don't send marketing messages on weekends (Friday or Saturday) or national holidays.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines. Jordan generally forbids content related, but not limited to, these products and services:

- Adult
- Alcohol
- Drugs
- Gambling
- Politics
- Religion
- Tobacco

## Best Practices and Compliance References

Telecommunications in Jordan are regulated by these agencies:

- [Telecommunications Regulatory Commission (TRC)](https://trc.gov.jo)
- [Ministry of Information and Communications Technology (MoICT)](https://moict.gov.jo)
- [Information and Communications Technology Association - Jordan (INTAJ)](https://intaj.net)