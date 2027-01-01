---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3d76e7099d19a762084a05a7fff97350cf9f89fa0e06ce095b514e4f1775c13
title: SMS Link Clicks Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_sms_link_clicks_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_sms_link_clicks_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c96e69443553b954e6775deaa347c63543866f75d93411c4ef3b863837110572
description: The SMS Link Clicks report includes engagement data for all links, including clicked and unclicked links. This report is available only when you use Marketing Cloud Engagement shortener and enable link tracking.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# SMS Link Clicks Report

The SMS Link Clicks report includes engagement data for all links, including clicked and unclicked links. This report is available only when you use Marketing Cloud Engagement shortener and enable link tracking.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d14213e28">Field Name</th>
        <th class="slds-cell-wrap" scope="col" id="d14213e31">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">EID</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The Enterprise ID number of the sender</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">ClientID</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The business unit ID number for the sender</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">SmsJobId</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">A unique identifier for each SMS job triggered in MobileConnect</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">SmsBatchId</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The batch associated with an SMS sends</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">SubscriberId</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">A unique ID for the subscriber</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">OriginalURL</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The URL included in the message body. URLs created using AMPscript appears with
          AMPscript instead of individual rendered URLs.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">FirstClickDateUTC</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The date that the URL was first clicked </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">TotalClicks</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The total number of times the URL was clicked</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">SendDate</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The date the message was sent</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">MessageName</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The name of the message sent</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">MessageType</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The type of message sent</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">CampaignName</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The name of the campaign associated with the message sent</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">MobileNumber</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The mobile number associated with the sender</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">ShortCode</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">The short code associated with the sent message</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">JourneyDefinitionId</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">A unique identifier for the journey that the message was deployed from</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">JourneyActivityId</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">A unique identifier for the journey activity that the message was deployed
          from</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Field Name" headers="d14213e28">
          <p>VerifiedClicks</p>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d14213e31">
          <p>The total number of subscriber clicks, excluding automated activity from user agents,
            such as device previews, and data centers like AWS and Google Cloud.</p>
        </td>
      </tr>
    </tbody></table>