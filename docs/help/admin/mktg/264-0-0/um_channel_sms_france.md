---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1d084e0075ab3e4ead87970a1fe8ca0970c2a4fca170c474e12adfbb5743cdf
title: Guide for Sending SMS Messages to France
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_france.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_france.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df7e35e23c6d7c2b81c250018bcfc853ff71b5487ec5d7432831027c98671f2e
description: Review the guidelines and restrictions for sending SMS messages to recipients in France. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to France

Review the guidelines and restrictions for sending SMS messages to recipients in France. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FI</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">33</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_france__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_france__ul_yg2_sdz_4dc">
              <li>DNA France</li>

              <li>Elisa France</li>

              <li>Sonera</li>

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

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">12 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">1 week</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Use a France custom alphanumeric code for one-way sending for marketing and transactional sends. You can also use a local short code for sending. Alphanumeric codes can't be generic and must be associated with the brand, enterprise, product, or service. These codes can only use alphanumeric characters and spaces. Register your alphanumeric code on the French Protected Sender ID list in advance to deploy your SMS code in this market. Confirm this registration via email or letter to ensure your sender is protected by using Marketing Cloud Next. All letters must be printed on corporate letterhead and signed, dated, and rubber-stamped. Incomplete or erroneous documentation causes delays in the registration process.

You can use a two-way short code services for marketing or transactional sending, but not both. Consider using a shared short code for marketing sends to improve time to send and cost savings. Marketing SMS messages must include an opt-out via short code, including a call-to-action at the end of the message such as "Nous avons recu votre demande. Vous ne devriez plus recevoir de message de notre part. SMS non surtaxé.". Private short codes must include a contact text response such as "Service éditée par \[company name\], \[company address\]. \[company email\] SMS non surtaxé opéré par \[carrier\]," All short codes usage must be initiated by an MT send.

Marketing sends are banned on Sundays and public holidays. France enforces these curfews on all other days (UTC+01:00 or +02:00, depending on the season):

- Monday through Friday from 8 AM to 8 PM
- Saturday from 10 AM to 6 PM

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines.

## Best Practices and Compliance References

Consider using different alphanumeric codes for marketing and transactional messaging. Telecommunications in France are regulated by these organizations:

- [Autorité de Régulation des Communications Electroniques et des Postes (ARCEP)](https://arcep.fr)
- [Agence Nationale des Fréquences (ANFR)](https://anfr.fr)
- [Association Française pour le développement des services et usages Multimédias Multi-opérateurs](https://af2m.org)