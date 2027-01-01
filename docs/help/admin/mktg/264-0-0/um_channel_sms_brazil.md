---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33e66f756949f34750915f6f2adaefa699eec5b1e1dde31e64fd63cf6b61e0be
title: Guide for Sending SMS Messages to Brazil
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_brazil.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_brazil.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b75243d1fd7a909b8f1024da6e340eb8da9691c3bdfac7c978b37f3661158fa
description: Review the guidelines and restrictions for sending SMS messages to recipients in Brazil. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Brazil

Review the guidelines and restrictions for sending SMS messages to recipients in Brazil. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">BR</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">55</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_brazil__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_brazil__ul_yg2_sdz_4dc">
              <li>Claro Brazil</li>

              <li>Vivo</li>

              <li>TIM Brazil</li>

              <li>Oi Movel</li>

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

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">6 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Use a Brazil short code for two-way sends that support marketing and transactional sends. Network carriers require monthly sending rates of at least 100,000 sends per month to keep a short code active. We recommend planning your sending rate as soon as possible before procuring a short code. Conduct marketing sends from Monday through Friday, 8 AM to 6 PM, and Saturday from 9 AM to 1 PM (UTC−03:00). You also can't send messages during national holidays.

Financial services customers must register full URLs used in messages before sending. Brazilian carriers can block these messages in order to implement additional fraud protection. When applying for a code, include sample content with URLs to prevent blocking these messages. Make sure your messages include the name of the business and a full list of URLs.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines. Brazil generally forbids content related, but not limited to, these products and services:

- Adult
- Alcohol
- Gambling
- Politics
- Religion

## Best Practices and Compliance References

Consider using different alphanumeric codes for marketing and transactional messaging. Telecommunications in Brazil are regulated by these agencies:

- [It is Agência Nacional de Telecomunicações](https://mctic.gov.br)
- [ABR Telecom](https://abrtelecom.com.br)
- [Telebrasil](https://telebrasil.org.br)
- [Ministério da Ciência, Tecnologia, Inovações e Comunicações](https://mctic.gov.br)