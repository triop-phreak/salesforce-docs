---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9216d1f961020aa3039e50f7944a69aef5718ba36f476aecbadaf0e521dd5d83
title: Guide for Sending SMS Messages to Malaysia
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_malaysia.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_malaysia.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52513175965fac1c51d1085df7fe312929bbecdbce8a77da6eb74c4a64e5779d
description: Review the guidelines and restrictions for sending SMS messages to recipients in Malaysia. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Malaysia

Review the guidelines and restrictions for sending SMS messages to recipients in Malaysia. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">MY</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">60</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_malaysia__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_malaysia__ul_yg2_sdz_4dc">
              <li>Digi</li>

              <li>Maxis</li>

              <li>Celcom</li>

              <li>U Mobile</li>

              <li>XOX Malaysia</li>

              <li>TuneTalk</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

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

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes, except for Digi network</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Shortened URLs</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Long URLs in Message</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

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

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_malaysia__ul_rw1_bws_ydc"><!-- --></a>
            <ul id="um_channel_sms_malaysia__ul_rw1_bws_ydc">
              <li>1 week for shared short codes</li>

              <li>8–16 weeks for private short codes</li>

            </ul>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">1 week</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">1 week</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Comments</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

        </tr>
      </tbody>
    </table>

## SMS Code Provisioning Guidelines

Use international or local long codes set up for one-way sending. Manage opt-outs with a web link or customer preference center.

Malaysia also supports two-way marketing and transactional communication with short codes. Domestic enterprises must register a unique alphanumeric code that's associated with their brand or enterprise. Alphanumeric codes are used to allowlist local traffic and filter out non-registered senders. These codes can include alphanumeric characters and spaces. Local carriers must approve and allowlist all requests before SMS deployment. Local carriers deliver messages sent from approved alphanumeric codes using generic local short codes.

You can procure shared short codes with up to five allocated keywords. Banks and other financial institutions can't use shared short codes.

Begin all messages sent within Malaysia with the characters RM0. These characters count against the total number of characters in the message, and not all carriers support concatentaion. We recommend that you limit messages to 160 characters (70 for Unicode), including the mandatory RM0 prefix. All messages must also include the enterprise or brand name.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines. Malaysia generally forbids content related, but not limited to, these products and services:

- Adult
- Alcohol
- Gambling
- Religion
- Poltical
- Tobacco

Restrict marketing communications to 8 AM to 11 PM (GMT+08:00).

## Best Practices and Compliance References

Telecommunications in Malaysia are regulated by [Malaysian Communications and Multimedia Commission](https://mcmc.gov.my/en/home).