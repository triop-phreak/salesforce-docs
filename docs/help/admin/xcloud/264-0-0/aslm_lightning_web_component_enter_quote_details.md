---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ab8ef78a6f1c507049a1b8c3d25f6a42806ca4c35df07d90dced9e969209348
title: Enter Quote Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_lightning_web_component_enter_quote_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_enter_quote_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c75d6e1557c43303517653d18dfe4d66c09dd493193f59d661d33aaeae13d4a
description: Capture the mandatory quote details for creating or updating a quote. Your quote can include details such as name, price book, and optional address.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enter Quote Details

Capture the mandatory quote details for creating or updating a quote. Your quote can include details such as name, price book, and optional address.

## Input Fields

These parameters configure different components during the Quote Creation process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enable Loader</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the component ‌should show spinners during fetching of data.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Launch Record ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID that triggers or launches the LWC or the related flow.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Launch Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the value for ConfigureQuote when launched from a quote context for async quote edit operations, otherwise pass an empty value.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Quote ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the Quote ID for work source addition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID to track produced or consumed events through LMS.</td></tr></tbody></table>

## Output Fields

These parameters are used to describe the components for the Quote Creation process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Quote ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the Quote ID that is created in the flow during the work estimation process.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Record ID in Context</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the flow record ID for the work estimation process. If the ID is unavailable, retrieve it from the URL. Otherwise, use the ID that was used to create the quote for the flow.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Launch Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the action type that was entered or retrieved from the URL.</td></tr></tbody></table>

## Published LMS Events and Triggers

These are the events and their trigger condition during quote creation process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">quotedata</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when there are changes to the values of the quote input fields,
              such as the name, price book, and address. It also includes any data that is pre-loaded from
              the launch record.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">navigation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when the quotecreated LMS event is received and sets the Quote ID
              output variable.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">showtoast(Operation Type: graphql error, Operation Status: false)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers when there's an error fetching these data from the launch records:</p>
              <ul>
                <li>Asset</li>

                <li>Account</li>

                <li>Work Order</li>

                <li>Order</li>

                <li>Quote</li>

              </ul>
              <p style="margin-bottom:0;">This event also triggers when there's an error fetching an existing quote during the
                work estimation process.</p>
            </td>

          </tr>
        </tbody>
      </table>

## LMS Events Monitored

When the system receives the quotecreated event, it performs these actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Trigger Monitored</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">quotecreated</td><td class="slds-cell-wrap" style="vertical-align:top;">This event sets the LWC's output Quote ID variable using the quote ID from the payload, and then fires the navigation event with the action set to Next.</td></tr></tbody></table>