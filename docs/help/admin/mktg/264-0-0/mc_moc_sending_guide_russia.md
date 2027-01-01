---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4804e48c969c6d28626fd3e41925c1d5100a0c7f95569d63683dc2b396b7f6e2
title: MobileConnect Guide for Sending SMS Messages to Russia
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_sending_guide_russia.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_sending_guide_russia.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a1b609f8684376ffcde6fa70b6a6697b8a9173ba7b57fa14772ce30a72c8307
description: Review the MobileConnect guidelines and restrictions for sending SMS messages to recipients in Russia. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on MobileConnect use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# MobileConnect Guide for Sending SMS Messages to Russia

Review the MobileConnect guidelines and restrictions for sending SMS messages to recipients in Russia. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on MobileConnect use cases and applicable legal and industry requirements.

## General Guidelines and Deliverability

Russia is the fourth largest smartphone market in the world.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25082e47">Overview</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25082e50">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e47 ">Country</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e50 ">Russia</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e47 ">
              <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank">ISO 3166 Country Code</a>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e50 ">RU</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e47 ">International Dialing Code</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e50 ">7</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e47 ">Major Carriers</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e50 ">
              <ul>
                <li>MTS Russia</li>

                <li>MegaFon</li>

                <li>Beeline</li>

                <li>Tele2 Russia (Rostelecom)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e47 ">From Name Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e50 ">Yes (required)</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e47 ">Unicode Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e50 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e47 ">International Code Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e50 ">Yes, using alpha sender ID</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e47 ">Local Partner Required for Delivery</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e50 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e47 ">Message Length Maximum</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e50 ">160 GSM characters or 70 Unicode characters (such as Cyrillic characters)</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e47 ">Concatenation Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25082e50 ">No</td>

          </tr>
        </tbody>
      </table>

## Supported Codes

      
|   | Private/Dedicated Short Code | Shared Short Code | International Long Code | Local Long Code | Alpha | Alpha Preregistration Required |
| --- | --- | --- | --- | --- | --- | --- |
| **Marketing Cloud Engagement Supported** | No | No | Yes via Alpha Only | No | Yes | Yes |
| **2-Way Support** | No | No | No | — | No | — |
| **Provisioning Time** | — | — | Approximately one week | — | — | — |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note

The provisioning times listed in this table are estimates based on historical trends. The mobile carriers don't provide firm lead times, so the actual time required to obtain your phone numbers can differ from these estimates. Holidays, increased demand, and carrier network freeze periods (which vary by country and carrier) can cause delays.

## SMS Code Provisioning Guidelines

The Russian mobile carriers only support sending messages using preregistered alphanumeric sender IDs. Alphanumeric sender IDs only support one-way messaging. Numeric codes (long codes and short codes) aren’t supported.

If you send a message using a sender ID that isn’t registered, messages to MTS and MegaFon deliver your message with a generic alpha code.

Senders who are based in Russia must provide this information when registering sender IDs:

- The alphanumeric sender ID that you want to register. Sender IDs are case-sensitive and can’t include spaces.
- The name of your company, brand, or organization.
- The URL of the website for your company, brand, or organization.
- Your Major State Registration Number (ОГРН), if you have one.
- Your VAT or tax number (ИНН).
- The approximate number of messages that you plan to send each month.

Senders who are based outside of Russia must provide this information when registering sender IDs:

- The alphanumeric sender ID that you want to register. Sender IDs are case-sensitive and can’t include spaces.
- A description of the types of messages that you plan to send.
- Samples of the message templates that you plan to use.
- The name of your company, brand, or organization.
- The URL of the website for your company, brand, or organization.
- Your Major State Registration Number (ОГРН), if you have one.
- Your VAT or tax number (ИНН).
- The approximate number of messages that you plan to send each month.

## Delivery and Sender ID Rules and Best Practices

Cyrillic characters aren’t part of the GSM character set. As a result of this SMS limitation, SMS messages that contain any Cyrillic characters can only contain 70 characters per message part.

These requirements apply to marketing messages:

- You can only send marketing messages to recipients who have explicitly consented to receive marketing SMS messages from you.
- You must explicitly convey the terms of the marketing campaign to the user before they opt in.
- You must include cost-free options to opt out, such as a URL or toll-free support number.
- You can only send marketing messages between 8 AM and 10 PM in the local time zone of the recipient.

These requirements apply to transactional messages:

- You must have a current business relationship with the recipient to send transactional messages.
- A current business relationship doesn’t authorize you to send marketing messages. You must have separate and explicit consent to send marketing messages.
- While it isn’t required, it’s a good idea to include a customer support phone number or URL in each message.

## Restricted Content

Messages that contain or imply this content aren’t allowed:

- Gambling or betting.
- Adult content.

If you attempt to send restricted content from your alphanumeric sender ID, the message fails. If you continue to attempt to send restricted content, the carriers can block all messages that are sent using that sender ID.

## Best Practice and Compliance References

- [Federal Agency for Press and Mass Media](http://government.ru/en/department/66/)
- [Ministry of Digital Development, Communications and Mass Media of the Russian Federation](https://digital.gov.ru/en/ministry/common/)