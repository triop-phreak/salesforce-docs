---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba73754d82f879a3c0356af3b9d06cd082ef8953a12bb07c2409b854a83b0cd7
title: Guide for Sending SMS Messages to Singapore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_singapore.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_singapore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5757f1ccdeea478fd6bc5d674803d3188fbde32c1817955d058a2cf9fd52546
description: Review the guidelines and restrictions for sending SMS messages to recipients in Singapore. This information is for general informational purposes only. This information doesn't and isn't intended to constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Singapore

Review the guidelines and restrictions for sending SMS messages to recipients in Singapore. This information is for general informational purposes only. This information doesn't and isn't intended to constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">SG</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">65</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_singapore__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_singapore__ul_yg2_sdz_4dc">
              <li>SingTel</li>

              <li>StarHub</li>

              <li>M1 Singapore</li>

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
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">12 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">3 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">1 week</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires SSIR portal preregistration</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires SSIR portal preregistration</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires SSIR portal preregistration</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Use a Singapore alphanumeric code for sending one-way messages, both locally and internationally. Use a Singapore long or short code for two-way messaging.

Alphanumeric codes can't be generic. They must be associated with a brand, enterprise, product, or service. These codes can only use alphanumeric characters and spaces, with a minimum of 3 and a maximum of 11 characters.

To make sure your SMS messages to Singapore aren't labeled as Likely Scam or blocked, register your alphanumeric code or preallocated short or long code in the [SMS Sender ID Registry (SSIR) Portal](https://smsregistry.sg/web/create-account). To register the code, follow the instructions in the [SSIR Guide](https://www.sgnic.sg/docs/default-source/faq-pdfs/ssir-portal-user-guide.pdf?sfvrsn=d676ae25_0). For all codes, add Sinch Singapore Pte Ltd as the SMS aggregator or supplier. For long codes, provide the phone number without the 65 country code prefix. For example, register the number 6598233122 as 98233122. For details, see the [SSIR rules of registration](https://www.sgnic.sg/smsregistry/rules-of-registration).

After your code is approved, complete the [Singapore Letter of Authorisation (LOA)](https://docs.google.com/document/d/1RAGUomkVwd_YhfxJIE7DUE98H0hMG3B--SWyHihdmRk/edit?tab=t.0) and share it with your Salesforce account executive.

Even if your business isn’t based in Singapore, you can sign up on the SSIR Portal after you get a local Unique Entity Number (UEN). You can obtain a UEN by registering with the [Accounting and Corporate Regulatory Authority (ACRA)](https://www.acra.gov.sg/). Register as a local subsidiary or foreign branch office, after paying the required fees.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Provide an opt-out option in marketing messages and communicate during business hours only. Make sure your contact lists exclude numbers listed in the national [Do Not Call (DNC) Registry](http://dnc.gov.sg) or establish explicit consent before sending messages. The [Monetary Authority of Singapore (MAS)](https://www.mas.gov.sg/news/media-releases/2022/mas-and-abs-announce-measures-to-bolster-the-security-of-digital-banking) and the Association of Banks in Singapore (ABS) have enhanced digital banking security by removing clickable links in SMS messages. Therefore, all financial institutions must omit links in their SMS communications. Singapore generally forbids content related, but not limited to, adult, drugs, tobacco, money lending, and gambling products and services.

## Best Practices and Compliance References

Consider using different alphanumeric codes for marketing and transactional messaging. Telecommunications in Singapore are regulated by these organizations:

- [Infocomm Media Development Authority (IMDA)](http://imda.gov.sg)
- [Government Technology Agency (GovTech)](http://tech.gov.sg)
- [Personal Data Protection Commission (PDPC)](http://pdpc.gov.sg)
- [Monetary Authority of Singapore (MAS)](https://www.mas.gov.sg/)
- [Singapore Network Information Centre (SGNIC) Pte Ltd](https://sgnic.sg/)