---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3ff83eee7557cae000c6bf5613e8c9316862ead7ec782a0974956dc9b826f27
title: Clicks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_clicks.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_clicks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7ab427675d2ff557e4fe49922353978e4a75666e5b90c1974ab5aa085af8b59
description: The click event extract file shows all instances of a clicked link in an email occurring within the specified date range. The events in this report relate to all sends for subscribers on a list or related to a particular send.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Clicks

The click event extract file shows all instances of a clicked link in an email occurring within the specified date range. The events in this report relate to all sends for subscribers on a list or related to a particular send.

## Output Types

- CSV
- TAB
- XML

## Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Clicks">
        <caption>Clicks</caption>
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61062e69">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61062e72">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61062e75">Possible Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61062e78">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61062e81">Character Length</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">ClientID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">The system account identifier associated with attribute
              set</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">-2^63 (-9,223,372,036,854,775,808) to 2^63-1
              (9,223,372,036,854,775,807)</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Numeric</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">SendID or JobID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Identifier associated to an email send</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Number</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">SubscriberKey</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Customer-specified subscriber unique identifier associated with
              attribute set. By default, the value is the same as
              EmailAddress.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">254</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">EmailAddress</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Subscriber email address identifier associated with attribute
              set</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">254</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">SubscriberID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">System-generated subscriber unique identifier associated with
              attribute set.SubscriberID relates to the Subscribers
              fileSubscriberIDcolumn.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Number</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">ListID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Identifier for the list the job sent to</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Number</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">EventDate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Date click event occurred</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Datetime</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">EventType</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Identifier for the event type</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">Click</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">6</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">SendURLID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Unique identifier for individual URL in send</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Number</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">URLID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Value used by applicable database to identify target URL of the
              link</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Number</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">URL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Target URL of the link</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">4000</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">Alias</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Value in Alias attribute of the link</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">500</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">BatchID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Identifies batch associated with a triggered email sent event -
              defaults to 0 for a marketing list send</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">
              <p>Sample values:</p>
              <p>SendID,EventDate,SubscriberKey,EmailAddress,TriggeredSendExternalKey,BatchId</p>
              <p>1234,1/2/2009,"example@example.com","example@example.com","Coupon",1</p>
              <p>1234,1/2/2009,"example@example.com","example@example.com","Coupon",2</p>
              <p style="margin-bottom:0;">1238,1/10/2009,"example@example.com","example@example.com","Coupon",1</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Number</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">TriggeredSendExternalKey</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">External key associated to a triggered send definition if the
              bounce resulted from a triggered send request</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">100</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">Browser</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Browser where click event occurred. This field is included only
              if you selected <strong class="uicontrol">Include User Agent
                Information</strong>.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Text</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">none</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">EmailClient</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Email client the subscriber received the email in. This field is
              included only if you selected <strong class="uicontrol">Include User Agent
                Information</strong>.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Text</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">none</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">OperatingSystem</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Subscriber’s operating system. This field is included only if you
              selected <strong class="uicontrol">Include User Agent
                Information</strong>.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Text</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">none</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e69 ">Device</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e72 ">Device where click event occurred. This field is included only if
              you selected <strong class="uicontrol">Include User Agent
                Information</strong>.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e75 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e78 ">Text</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d61062e81 ">none</td>

          </tr>
        </tbody>
      </table>