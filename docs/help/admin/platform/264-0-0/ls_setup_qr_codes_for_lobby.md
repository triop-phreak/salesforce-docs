---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1797a13630a4f9b0b8907aac3193b227ff23e04c69f8d1b327c01ad2e6b1cf9c
title: Add the Lobby Management QR Code Component to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_setup_qr_codes_for_lobby.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_setup_qr_codes_for_lobby.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cd407a2ea3b3811ee81f5444a69afa6d5be2c5b7e89ed27b3fcd0a5b940c497
description: You can add the QR code component to the service territory record page and to the waitlist record page.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add the Lobby Management QR Code Component to Record Pages

You can add the QR code component to the service territory record page and to the waitlist record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45949e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45949e69 ">To access the Lobby Management dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45949e69 ">Greeter permission set license</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter User Interface, and then select **Lightning App Builder**.
2. Under Action, click **Edit** next to the Service Territory Page or Waitlist Record page.
3. In Lighting App Builder, under the Components section, drag the QR Code component onto the record page.
4. In the attributes panel on the right, for Target URL Field, select **Link** for a waitlist and **Self Check In URL** for a service territory.