---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44340b86d66142ee34bf9ec0fcf3ee28ca9c785d5b4fc0199f18630cea5d6fce
title: Guide for Sending SMS Messages to Hong Kong
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_hong_kong.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_hong_kong.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e66ef4789194b0c8c707a8266f84b71a16b459bba4da86c5ad08666995b6b01
description: Review the guidelines and restrictions for sending SMS messages to recipients in Hong Kong. This information is for general informational purposes only. This information doesn't and isn't intended to constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Hong Kong

Review the guidelines and restrictions for sending SMS messages to recipients in Hong Kong. This information is for general informational purposes only. This information doesn't and isn't intended to constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">HK</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">852</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>China Mobile HK</li>

              <li>CSL HK</li>

              <li>PCCW-HKT</li>

              <li>3 Hong Kong</li>

              <li>SmarTone</li>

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

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> Yes, but we recommend using local long codes. </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">--</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">1 week</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">3 weeks</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>4 weeks for verified codes</li>

              <li>2 weeks for nonverified codes</li>

            </ul>
          </td>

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

With a connection rate of over 180%, Hong Kong is one of the most mobile-connected places in the Asia-Pacific region. For optimal results, use a Hong Kong long code. When you apply for a long code, estimate your monthly message volume to avoid delays.

You don’t need prior opt-in consent from the recipient to send commercial electronic messages (CEMs), which include SMS messages. However, you must follow the guidelines set by the [Office of Communications Authority](https://www.ofca.gov.hk/en/home/index.html) and the [Unsolicited Electronic Message Ordinance (UEMO)](https://www.ofca.gov.hk/filemanager/ofca/en/content_761/tucac_paper2013-05.pdf):

- Include your company, organization, or brand name.
- Give recipients a way to unsubscribe at no cost, such as a URL or toll-free phone number.
- Honor unsubscribe requests.
- Cleanse your distribution lists against the [Do-Not-Call Registry](http://dnc.gov.hk/).
- Don’t send messages with misleading titles or text.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. You must check the Do-Not-Call Registry to make sure you don’t send messages to any phone numbers that are on this list, unless you have explicit consent. Hong Kong generally forbids content related, but not limited to, adult, spam, and gambling products and services.

## Best Practices and Compliance References

Consider using different alphanumeric codes for marketing and transactional messaging. Telecommunications in Hong Kong are regulated by the [Office of the Communications Authority](https://www.ofca.gov.hk/index.html).