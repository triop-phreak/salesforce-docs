---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94d650f086c2b80e7fc38dd9958a5ba4eac30ace43c6193b7b4ad0ad25a623d9
title: Guide for Sending SMS Messages to Argentina
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_argentina.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_argentina.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 440279976c6d3b5bda0b7c90af9146518fdfc76a7c6cca8c4096b9f976664e75
description: Review the guidelines and restrictions for sending SMS messages to recipients in Argentina. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Argentina

Review the guidelines and restrictions for sending SMS messages to recipients in Argentina. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">AR</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">54</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_argentina__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_argentina__ul_yg2_sdz_4dc">
              <li>Claro Argentina</li>

              <li>Personal</li>

              <li>Telefonica Argentina</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Unicode Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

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

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">12 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Use an Argentina short code for two-way sends that support marketing and transactional sends. Network carriers require mothly sending rates of at least 100,000 sends per month to keep a short code active. We recommend planning your sending rate as soon as possible before procuring a short code. All short code programs must support HELP and STOP keywork requests. Include FIN and BAJA keywords on all short codes. Conduct marketing sends from Monday through Sunday, 9 AM to 8 PM (UTC−03:00).

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines. Argentina generally forbids content related, but not limited to, these products and services:

- Adult
- Gambling
- Politics

## Best Practices and Compliance References

Consider using different alphanumeric codes for marketing and transactional messaging. Telecommunications in Argentina are regulated by [Ente Nacional de Comunicaciones](https://enacom.gob.ar) and [Cámara de Informática y Comunicaciones de la República Argentina](https://cicomra.org.ar).