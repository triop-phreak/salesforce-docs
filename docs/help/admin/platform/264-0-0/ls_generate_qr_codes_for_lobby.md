---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40899c37e528b3a6dfc17faeea58731da50702e8dd8e3025f88964a6ea621a24
title: Generate QR Codes for Lobby Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_generate_qr_codes_for_lobby.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_generate_qr_codes_for_lobby.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34d95b37a86cb0d35309d2e4ca07694ef69ad209d8ef66479291c1b3097b370a
description: Greeters can generate QR codes for service territories and waitlists. You can also download the QR code for display, printing, and offline use.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Generate QR Codes for Lobby Management

Greeters can generate QR codes for service territories and waitlists. You can also download the QR code for display, printing, and offline use. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22783e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22783e69 ">To access the Lobby Management dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22783e69 ">Greeter Permission Set license</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note To generate a QR code, you need read access to the waitlist or service territory record through sharing.

## Generate a QR Code for a Waitlist

1. From the App Launcher, find and select **Waitlists**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note When you create a waitlist, make sure you select **Enable self check in** and enter the Experience Site URL.
2. In the QR Code component, click **Generate QR Code**.
3. In the Target URL field, enter your Experience Site URL and click **Generate**.

## Generate a QR Code for a Service Territory

1. From the App Launcher, find and select **Service Territories**.
2. In the QR Code component, click **Generate QR Code**.
3. In the Target URL field, enter your Experience Site URL and click **Generate**.
4. From the App Launcher, find and select **Lobby Management** and activate a waitlist.