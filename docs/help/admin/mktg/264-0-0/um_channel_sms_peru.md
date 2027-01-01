---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f143e25df69eaf05904b277d55e1da15523d79ab70a72b8f5786b4b9045a7f2
title: Guide for Sending SMS Messages to Peru
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_peru.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_peru.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fdab3fb83c055a53b3f118ceb35304fcdd8e411ef2a8ee231a23a3709d7988d
description: Review the guidelines and restrictions for sending SMS messages to recipients in Peru. This information is for general informational purposes only. This information doesn't and isn't intended to constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Peru

Review the guidelines and restrictions for sending SMS messages to recipients in Peru. This information is for general informational purposes only. This information doesn't and isn't intended to constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">PE</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">51</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Telefonica Peru</li>

              <li>Claro Peru</li>

              <li>Nextel Peru</li>

              <li>Bitel Peru</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Unicode Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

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
          <td class="slds-cell-wrap" style="vertical-align:top;">Shortened URL</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Long URLs in Message</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes">
      <caption>Supported Codes</caption>
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Supported</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>12 weeks for private codes</li>

              <li>1 week for shared codes</li>

            </ul>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">10 weeks</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Comments</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td>

        </tr>
      </tbody>
    </table>

## SMS Code Provisioning Guidelines

When sending one-way messages, use an alphanumeric code for Peru's private short code owners, and a Peru short code for two-way messaging. Alphanumeric code registration is reserved for local enterprises only, meaning businesses with headquarters in Peru. Local carriers must approve all alphanumeric code requests before deploying SMS messages.

Alphanumeric codes can't be generic. They must be associated with a brand, enterprise, product, or service. These codes can only use alphanumeric characters and spaces, with a minimum of 3 and a maximum of 11 characters.

Provide program details upfront to obtain dedicated two-way short code services. Carriers require at least 300,000 monthly messages to keep a short code active.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Peru generally forbids content related, but not limited to, adult and gambling products and services.

## Best Practices and Compliance References

Consider using different alphanumeric codes for marketing and transactional messaging. Telecommunications in Peru are regulated by the [Organismo Supervisor de Inversión Privada en Telecomunicaciones (OSIPTEL)](https://www.osiptel.gob.pe/) and the [Ministerio de Transportes y Comunicaciones (MTC)](https://www.gob.pe/mtc).