---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2efffd5016f4a1a009b4047ab4ad259fd16c59f82124821f2cbacec8d0bdf7fd
title: MobileConnect Guide for Sending SMS Messages to Vietnam
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_sending_guide_vietnam.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_sending_guide_vietnam.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49e3b1f5fa212226e561ee23a16ba9cb2c872328dc894cada648aafd3ff1ac4e
description: Review the MobileConnect guidelines and restrictions for sending SMS messages to recipients in Vietnam. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on MobileConnect use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# MobileConnect Guide for Sending SMS Messages to Vietnam

Review the MobileConnect guidelines and restrictions for sending SMS messages to recipients in Vietnam. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on MobileConnect use cases and applicable legal and industry requirements.

## General Guidelines and Deliverability

The Vietnamese government imposes strict rules on SMS messages that contain promotional and advertising content. Senders who don’t abide by these rules are subject to severe fines, and the mobile carriers can block messages from noncompliant senders. For these reasons, Marketing Cloud Engagement doesn’t support sending promotional or advertising messages to recipients in Vietnam.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2413e47">Overview</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2413e50">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e47 ">Country</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e50 ">Vietnam</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e47 ">
              <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank">ISO 3166 Country Code</a>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e50 ">VN</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e47 ">International Dialing Code</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e50 ">84</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e47 ">Major Carriers</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e50 ">
              <ul>
                <li>Viettel</li>

                <li>MobiFone</li>

                <li>Vinaphone</li>

                <li>Vietnamobile</li>

                <li>iTelecom</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e47 ">From Name Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e50 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e47 ">Unicode Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e50 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e47 ">International Code Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e50 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e47 ">Local Partner Required for Delivery</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e50 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e47 ">Maximum Message Length</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e50 ">160 characters</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e47 ">Concatenation Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2413e50 ">Yes. Up to four message parts can be concatenated.</td>

          </tr>
        </tbody>
      </table>

## Supported Codes

      
|   | Private/Dedicated Short Code | Shared Short Code | International Long Code | Local Long Code | Alpha | Alpha Preregistration Required |
| --- | --- | --- | --- | --- | --- | --- |
| **Marketing Cloud Engagement Supported** | No | No | Yes | No | Yes | Yes |
| **Two-Way Support** | No | No | No | No | — | — |
| **Provisioning Time** | — | — | Approximately 6–8 weeks | — | Approximately 6–8 weeks | Approximately 6–8 weeks |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note

The provisioning times listed in this table are estimates based on historical trends. The mobile carriers don't provide firm lead times, so the actual time required to obtain your phone numbers can differ from these estimates. Holidays, increased demand, and carrier network freeze periods (which vary by country and carrier) can cause delays.

## SMS Code Provisioning Guidelines

Transactional messages are defined as messages that provide customer care information. Examples of SMS messages include:

- Information from banks, such as notices about account fluctuations and balances.
- Information from securities companies, such as information about placing and fulfilling orders.
- Information from power and water utility companies, including payment reminders and confirmations.
- Information from schools, such as academic calendar notification, notice of tuition payment, or contact sharing.
- Airline notifications, such as booking confirmation and flight updates.
- One-time passwords and other identity verification messages.
- Other customer care information, as long as the message doesn't advertise a product or service.

To register your transactional use case, you must provide this information:

- The sender ID that you want to use.
- The name of your company, organization, or brand.
- A description of your company or organization's business.
- A description of your SMS messaging use case.
- The message templates that you plan to use.
- A link to the website for your company, organization, or brand.
- A completed business license (BM02A) form in Vietnamese.
- An estimate of the number of messages that you plan to send each month.

Advertising messages introduce consumers to organizations and individuals doing business and promoting social activities, goods, and services, including profitable and nonprofitable services. Engagement doesn’t support sending advertising messages to recipients in Vietnam. Examples of advertising messages include:

- Bulk messages, in which a single message is sent to many recipients.
- Information about new products and services.
- Discounts and promotions for products and services.
- Voting information and results.
- Other advertising information.

Some examples of promotional keywords include giảm giá, quảng cáo, hấp dẫn, giảm \\d, giảm tố, giảm đến, giảm xx% khuyến mãi, quảng bá, giảm ngay, giảm học phí, giảm hphi, hphi cơ hội nhận ngay, đảng cộng sản vn, đảng cộng sản, khuyến mãi, Ưu đãi, tăng, chiết khấu, biểu tình, k mãi, cơ hội bốc thăm, rút thăm, trúng thưởng, mà KM, học bổng, and khi đăng ký. This list isn’t exhaustive.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_important.png)

Important

If you register a phone number or sender ID for a transactional use case, but your messages include promotional keywords, the carriers can block your messages.

## Alpha Sender ID Rules and Best Practices

These rules and guidelines apply to messages that you send using alphabetic sender names (sender IDs).

- The person who signs the authorization letter must be the person named in the business license. The authorization letter must be signed and stamped.
- You must register every alphabetic sender ID that you use to send messages to recipients in Vietnam. You must also register the message templates that you plan to send using alpha sender IDs. If you don't register, the carriers can block your messages.
- Generic sender IDs (such as "NOTICE") aren’t allowed in Vietnam.
- The sender ID must be the same as the company name or brand. If you plan to use a different name for your sender ID, you must provide proof of brand ownership, such as a trademark certificate.
- You can send no more than five messages to a single recipient in a 24-hour period.
- When your messages include URLs or phone numbers, add a space before and after the URL or phone number.
- If there’s a call center or text to a short code, add the fee for calls to the call center or texts to a short code.

## Restricted Content

Messages that contain or imply these types of content aren’t allowed:

- Adult content.
- Political content.
- Gambling content.
- Marketing content.

## Best Practice and Compliance Reference

- [Anti-SPAM Regulation Decree 2008](http://english.mic.gov.vn)
- [Viettel Process for Marketing Registration](http://tinnhanthuonghieu.vn)
- [1118989888887780.MobiFone Process for Marketing Registration](https://www.mobifone.vn/wps/portal/business)