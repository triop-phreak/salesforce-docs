---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66af368b621a6d11c7cb664e929133f0c25565061abcc479d8c8afce1e9195bb
title: Process a Hardware Asset Return
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_process_hardware_return.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_process_hardware_return.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88878ba8de8e7a1f31313aa0dee092da48bdc2612dd618aacb88da8d79be26db
description: Fulfill hardware return requests by routing equipment back to stockrooms or moving aging devices to secure disposal sites. Processing a return automatically updates asset statuses, generates logistics records, and maintains an immutable audit trail for compliance tracking.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Process a Hardware Asset Return

Fulfill hardware return requests by routing equipment back to stockrooms or moving aging devices to secure disposal sites. Processing a return automatically updates asset statuses, generates logistics records, and maintains an immutable audit trail for compliance tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109502e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109502e74 ">To process return orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109502e74 ">IT Hardware Asset Management permission set AND Hardware Asset Management - IT Fulfiller permission set license</td>

          </tr>
        </tbody>
      </table>

Return orders manage the overarching logistics for a single destination, while return order line items track each individual asset. If a request includes multiple devices assigned to different locations, the system automatically creates separate orders for each destination.

1. From the **App Launcher**, find and select **IT Hardware Asset Management**.
2. Select **Service Requests**, and open the relevant request record.
3. Click **New Asset Return**.
4. Specify **Destination Location** for the assets.
5. Save your changes.

The system generates a Return Order record for each unique destination stockroom or vendor specified in the request. The status for each linked asset record updates to Pending Reclaim. The Asset Activity log captures the transition that links the asset to the new Return Order Line Item for permanent traceability.