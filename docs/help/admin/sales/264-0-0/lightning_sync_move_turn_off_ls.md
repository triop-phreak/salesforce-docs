---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85938a3206cfb64b27b4e2c013ee42fae1918415b148476418ab5664c979b227
title: Turn Off Lightning Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_move_turn_off_ls.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_turn_off_ls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2c9b68ad37dcb14de00772dcdee90453889efa6e44e57e7270bfadef0783c4c
description: After you migrate your Lightning Sync settings and assign users to Einstein Activity Capture, turn off Lightning Sync. Then, if you use Microsoft® Office 365 with Exchange Web Service, upgrade to Microsoft Graph as your connection method with Einstein Activity Capture.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Turn Off Lightning Sync

After you migrate your Lightning Sync settings and assign users to Einstein Activity Capture, turn off Lightning Sync. Then, if you use Microsoft® Office 365 with Exchange Web Service, upgrade to Microsoft Graph as your connection method with Einstein Activity Capture.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Lightning Sync migration tool is available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Einstein Activity Capture is available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Lightning Sync migration tool and Einstein Activity Capture are available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Sales Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76606e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76606e78 ">To turn off Lightning Sync:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76606e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Einstein Activity Capture, and then select **Settings**.
2. From the Configuration tab, click **Turn Off Lightning Sync**.
    
    Users without the Einstein Activity Capture permission are removed from configurations and their contacts and events stop syncing. To get those users syncing again, [give them the Einstein Activity Capture permission](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_assign.htm&release=264.0.0&type=5 "Before your migrating users can use Einstein Activity Capture, they must have an Einstein Activity Capture user permission."), and add them to a configuration.
3. (Only if using Microsoft with Exchange Web Service) From Einstein Activity Capture Settings, [Upgrade Microsoft Office 365 Authentication Method to Microsoft Graph](https://help.salesforce.com/s/articleView?id=sales.eac_ews_graph.htm&release=264.0.0&type=5 "Microsoft is retiring Exchange Web Services (EWS) for Microsoft Office 365 in October 2026. Microsoft Graph API replaces EWS. Upgrade the authentication method of Einstein Activity Capture, Inbox, and Lightning Sync to use Microsoft Graph to avoid service disruption.").