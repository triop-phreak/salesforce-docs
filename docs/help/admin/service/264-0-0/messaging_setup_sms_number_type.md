---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1747b1bbe549ba155f619a5552e1a745d94d4ce36ad9f2b8b93d87f715bc354c
title: SMS Number Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_setup_sms_number_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_setup_sms_number_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 043dc1d423fd86c97d2cd2881c07d35d67934f2f6189d4efacce4cf2f7f2e3c9
description: Select the ideal type of phone number for providing customer service over text in Service Cloud. Whether you choose a short code, long code, toll-free long code, or a combination depends on your business needs.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# SMS Number Types

Select the ideal type of phone number for providing customer service over text in Service Cloud. Whether you choose a short code, long code, toll-free long code, or a combination depends on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="messaging_setup_sms_number_type__d956e672"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_setup_sms_number_type__d956e672" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced SMS channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            WhatsApp, Enhanced Facebook Messenger, Enhanced Apple Messages for Business, Enhanced
            LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

When choosing a number type, consider the following number type limitations, your country’s [messaging regulations](https://help.salesforce.com/apex/HTViewSolution?urlname=Digital-Engagement-SMS-Messaging-Reference-Messaging-Regulations-by-Country-A-F&language=en_US), and the [carrier filtering rules](https://help.salesforce.com/s/articleView?id=service.messaging_setup_sms_carrier_filtering.htm&release=264.0.0&type=5 "Carrier filtering is the practice where carriers block the delivery of some or all of the messaging from a specific number or business. To provide the best messaging solution for your customers, you must understand how and when carrier filtering occurs in Service Cloud.") that can affect your desired use cases. Salesforce will text-enable numbers on behalf of its customers. Depending on the country, customers can use their existing number or a number provided by Salesforce.

## Supported Number Types

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147465e127">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147465e129">Standard Long Codes</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147465e132">Toll-Free Long Codes</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147465e135">Short Codes</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147465e138">A2P Long Codes (Salesforce-Provided)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147465e142">Mobile/MSISDN (Salesforce-Provided)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e127 ">
              <strong>United States</strong>
            </td>

            <td data-label="Standard Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e129 ">
              <p>(MMS supported)</p>
              <p>Inbound-Initiated</p>
              <p style="margin-bottom:0;">Outbound-Initiated</p>
            </td>

            <td data-label="Toll-Free Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e132 ">
              <p>(MMS supported)</p>
              <p>Inbound-Initiated</p>
              <p>Outbound-Initiated</p>
              <p style="margin-bottom:0;">Automated Outbound</p>
            </td>

            <td data-label="Short Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e135 ">
              <p>(MMS not supported)</p>
              <p>Inbound-Initiated</p>
              <p>Outbound-Initiated</p>
              <p>Automated Outbound</p>
              <p style="margin-bottom:0;">Campaigns</p>
            </td>

            <td data-label="A2P Long Codes (Salesforce-Provided)" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e138 ">Not Available</td>

            <td data-label="Mobile/MSISDN (Salesforce-Provided)" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e142 ">Not Available</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e127 ">
              <strong>Canada</strong>
            </td>

            <td data-label="Standard Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e129 ">
              <p>(MMS supported)</p>
              <p>Inbound-Initiated</p>
              <p style="margin-bottom:0;">Outbound-Initiated</p>
            </td>

            <td data-label="Toll-Free Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e132 ">
              <p>(MMS supported)</p>
              <p>Inbound-Initiated</p>
              <p style="margin-bottom:0;">Outbound-Initiated</p>
            </td>

            <td data-label="Short Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e135 ">
              <p>(MMS not supported)</p>
              <p>Inbound-Initiated</p>
              <p>Outbound-Initiated</p>
              <p>Automated Outbound</p>
              <p style="margin-bottom:0;">Campaigns</p>
            </td>

            <td data-label="A2P Long Codes (Salesforce-Provided)" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e138 ">Not Available</td>

            <td data-label="Mobile/MSISDN (Salesforce-Provided)" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e142 ">Not Available</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e127 ">
              <strong>Other Countries</strong>
            </td>

            <td data-label="Standard Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e129 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Toll-Free Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e132 ">Not Available</td>

            <td data-label="Short Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e135 ">Not Available</td>

            <td data-label="A2P Long Codes (Salesforce-Provided)" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e138 ">
              <p>Inbound-Initiated</p>
              <p>Outbound-Initiated</p>
              <p>Automated Outbound</p>
              <p style="margin-bottom:0;">Campaigns</p>
            </td>

            <td data-label="Mobile/MSISDN (Salesforce-Provided)" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e142 ">
              <p>Inbound-Initiated</p>
              <p>Outbound-Initiated</p>
              <p style="margin-bottom:0;">Automated Outbound</p>
            </td>

          </tr>
        </tbody>
      </table>

## Specifications for Supported Number Types

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147465e342">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147465e344">Standard Long Codes</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147465e347">Toll-Free Long Codes</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147465e350">Short Codes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e342 ">
              <strong>Format</strong>
            </td>

            <td data-label="Standard Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e344 ">
              <p>7–15 digit number</p>
              <p style="margin-bottom:0;">Standard 10 digit</p>
            </td>

            <td data-label="Toll-Free Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e347 ">1–8XX number</td>

            <td data-label="Short Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e350 ">4–8 digit number</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e342 ">
              <strong>Throughput</strong>
            </td>

            <td data-label="Standard Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e344 ">
              <p>1–2 msgs/sec</p>
              <p>1:1 message ratio; 3:1 max*</p>
              <p style="margin-bottom:0;">15K msgs/month max</p>
            </td>

            <td data-label="Toll-Free Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e347 ">
              <p>10–100 msgs/sec (U.S. only), all other follow Long Code P2P</p>
              <p style="margin-bottom:0;">Avoid URLs**</p>
            </td>

            <td data-label="Short Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e350 ">10–500 msgs/sec</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e342 ">
              <strong>Message Delivery Quality/Trust</strong>
            </td>

            <td data-label="Standard Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e344 ">Low</td>

            <td data-label="Toll-Free Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e347 ">Medium</td>

            <td data-label="Short Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e350 ">High</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e342 ">
              <strong>Setup Time</strong>
            </td>

            <td data-label="Standard Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e344 ">Minutes</td>

            <td data-label="Toll-Free Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e347 ">Less than 3 days</td>

            <td data-label="Short Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e350 ">Weeks</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e342 ">
              <strong>Pre-Approval / Regulatory Compliance Requirements</strong>
            </td>

            <td data-label="Standard Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e344 ">No</td>

            <td data-label="Toll-Free Long Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e347 ">No</td>

            <td data-label="Short Codes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147465e350 ">Yes</td>

          </tr>
        </tbody>
      </table>

\* Ratio of outbound to inbound

\*\* Avoid URLs: If you intend to include a link, relevancy and frequency are important. Shortened URLs are particularly problematic, as they are likely to be marked as spam.

## Supported Countries

These countries and regions are where Agentforce Contact Center Digital and Digital Engagement have an established relationship with an aggregator to support conversational SMS. Click a country to view its specific messaging regulations.

- [Australia (AU)](https://help.salesforce.com/s/articleView?id=000380718&language=en_US&type=1)
- [Austria (AT)](https://help.salesforce.com/s/articleView?id=000393739&language=en_US&type=1)
- [Belgium (BE)](https://help.salesforce.com/s/articleView?id=000380716&language=en_US&type=1)
- [Brazil (BR)](https://help.salesforce.com/s/articleView?id=000380714&language=en_US&type=1)
- [Canada (CA)](https://help.salesforce.com/s/articleView?id=000380713&language=en_US&type=1)
- [Denmark (DK)](https://help.salesforce.com/s/articleView?id=000393740&language=en_US&type=1)
- [Finland (FI)](https://help.salesforce.com/s/articleView?id=000393741&language=en_US&type=1)
- [France (FR)](https://help.salesforce.com/s/articleView?id=000380719&language=en_US&type=1)
- [Germany (DE)](https://help.salesforce.com/s/articleView?id=000380720&language=en_US&type=1)
- [Hong Kong (HK)](https://help.salesforce.com/s/articleView?id=000393743&type=1&language=en_US)
- [Hungary (HU)](https://help.salesforce.com/s/articleView?id=000393744&language=en_US&type=1)
- [Ireland (IE)](https://help.salesforce.com/s/articleView?id=000393747&language=en_US&type=1)
- [Malaysia (MY)](https://help.salesforce.com/s/articleView?id=000393749&language=en_US&type=1)
- [Norway (NO)](https://help.salesforce.com/s/articleView?id=000393750&language=en_US&type=1)
- [Poland (PL)](https://help.salesforce.com/s/articleView?id=000380722&language=en_US&type=1)
- [Portugal (PT)](https://help.salesforce.com/s/articleView?id=000393752&language=en_US&type=1)
- [Singapore (SG)](https://help.salesforce.com/s/articleView?id=000393753&language=en_US&type=1)
- [Spain (ES)](https://help.salesforce.com/s/articleView?id=000393754&language=en_US&type=1)
- [Sweden (SE)](https://help.salesforce.com/s/articleView?id=000393755&language=en_US&type=1)
- [Switzerland (CH)](https://help.salesforce.com/s/articleView?id=000393756&language=en_US&type=1)
- [Taiwan (TW)](https://help.salesforce.com/s/articleView?id=000393757&language=en_US&type=1)
- [United Kingdom (UK)](https://help.salesforce.com/s/articleView?id=000380729&language=en_US&type=1)
- [United States (US)](https://help.salesforce.com/s/articleView?id=000380723&language=en_US&type=1)