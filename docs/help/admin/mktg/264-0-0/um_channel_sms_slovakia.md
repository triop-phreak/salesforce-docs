---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e379a6106227f6431381b4be564a8d87d730ffb3770f8ecda9a8b4a6134e20bb
title: Guide for Sending SMS Messages to Slovakia
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_slovakia.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_slovakia.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb03292a8176f155f2ca067985359c10ffabab4d99f9d33ed7797aad7f2deee4
description: Review the guidelines and restrictions for sending SMS messages to recipients in Slovakia. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Slovakia

Review the guidelines and restrictions for sending SMS messages to recipients in Slovakia. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">SK</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">421</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_slovakia__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_slovakia__ul_yg2_sdz_4dc">
              <li>Orange Slovakia</li>

              <li>Slovak Telecom</li>

              <li>O2 Slovakia</li>

              <li>4ka Slovakia</li>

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

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">3 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">6 weeks</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Use a Slovakia alphanumeric code for one-way sends that handle both marketing and transactional sends. Alphanumeric codes can't be generic and must be associated with the brand, enterprise, product, or service. These codes can only use alphanumeric characters and spaces. These codes require a minimum of 3 characters and a maximum of 11 characters. Manage opt-outs via web forms or preference centers. You can also use local two-way long codes for marketing and transactional sends.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines.

## Best Practices and Compliance References

Consider using different alphanumeric codes for marketing and transactional messaging. Telecommunications in Slovakia are regulated by [Regulatory Authority for Electronic Communications and Postal Services](https://teleoff.gov.sk).