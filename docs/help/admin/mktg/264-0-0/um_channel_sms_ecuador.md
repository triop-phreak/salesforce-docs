---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51eff289d7c4bdc1be8016b5e05050bb5995a255a3cdfdb4a72a2af97fc25d78
title: Guide for Sending SMS Messages to Ecuador
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_ecuador.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_ecuador.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dc53910c9f48c3f211e91f97768ad6af46de304b0db3e79a1656fd04866f004
description: Review the guidelines and restrictions for sending SMS messages to recipients in Ecuador. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Ecuador

Review the guidelines and restrictions for sending SMS messages to recipients in Ecuador. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">EC</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">593</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_ecuador__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_ecuador__ul_yg2_sdz_4dc">
              <li>Telefonica Ecuador</li>

              <li>CNT Ecuador</li>

              <li>Claro Ecuador</li>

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

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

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

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">12 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Only local business entities can use an Ecuador short code for two-way sends that support marketing and transactional sends. Otherwise, international businesses can only use an international long code for transaction purposes, such as MFA sends, social media notifications, or international financial company notifications. International customers sending messages that include URLs must get this content approved and allowlisted:

- Long code or Sender ID
- URL
- Message content

Network carriers require local companies maintain short code monthly sending rates of at least 100,000 sends per month to keep that code active. We recommend planning your sending rate as soon as possible before procuring a short code. Use separate codes for marketing and transactional sending.

Conduct marketing sends from Monday through Friday, 8 AM to 6 PM (UTC−05:00). Don’t send marketing SMS messages on weekends.

Marketing content is initially delivered from the 9107 short code to Claro numbers only. Subsequent messages arrive from your short code. Make sure that your call-to-action messages refer to your short code initially to make sure that your initial reply is routed correctly.

Marketing SMS messages must include the enterprise or brand name in the message body. Opt-in can come from any channel, but you must demonstrate proof of opt-in for any complaint. STOP keywords must be set up on the short code for processing SMS opt-out requests. Include SMS HELP keyword messages in your program

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines. Ecuador generally forbids content related, but not limited to, these products and services:

- Adult
- Alcohol
- Drugs
- Gambling
- Politics
- Religion

## Best Practices and Compliance References

Telecommunications in Ecuador are regulated by [Agencia de Regulación y Control de las Telecomunicaciones](https://www.arcotel.gob.ec/).