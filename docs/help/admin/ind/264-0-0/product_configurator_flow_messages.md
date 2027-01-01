---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41bacebbfd852a18fb731885cbdd989e5b046d24b95db6c43c94c76f8c20edc0
title: Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d329d2a0347b175156bca03ed581f62e82d8fc8f405ec08dca3257b5b3a33298
description: Messages is a UI display component that renders validation messages to Product Configurator users. The component shows messages in an expandable accordion and filters messages by severity, either Error, Warning, or Info. Messages has no output properties, and doesn’t listen to or fire any events.
products:
  - Revenue Cloud
release: "264"
---
# Messages

Messages is a UI display component that renders validation messages to Product Configurator users. The component shows messages in an expandable accordion and filters messages by severity, either Error, Warning, or Info. Messages has no output properties, and doesn’t listen to or fire any events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Messages Responsibilities

- Display validation messages as Error, Warning, or Info, in an expandable accordion interface
- Sort messages by severity
- Show count badges for each message type
- Allow users to filter messages by severity
- Dynamically track accordion height
- Support fixed or relative positioning for messages in the user interface

## API Name

S01\_Messages

## Input Properties

Messages accepts data from these parent and flow component properties, set by users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64546e116"><strong>Property</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64546e120"><strong>Type</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64546e124"><strong>Required</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64546e128"><strong>Description</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64546e116 ">messages</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64546e120 ">Array</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d64546e124 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64546e128 ">Array of message objects from DataManager</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64546e116 ">areMessagesFixed</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64546e120 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d64546e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64546e128 ">
              <p style="margin-bottom:0;">Whether messages have fixed position (scroll with UI) or relative position</p>
            </td>

          </tr>
        </tbody>
      </table>