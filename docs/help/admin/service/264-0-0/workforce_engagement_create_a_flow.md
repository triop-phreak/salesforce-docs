---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e01cb052cfdf0f0da406bd9ea40af267fc77b963e0e807b574a8b468814a0167
title: Create a Platform-Event Triggered Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_a_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_a_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67c3fda906670f5a201cec463d57636124e83af225fccfcf069b0ae9caf6da36
description: Create a platform-event-triggered flow to automate service rep's status changes.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Platform-Event Triggered Flow

Create a platform-event-triggered flow to automate service rep's status changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121028e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121028e69 ">To create flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121028e69 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow** and select **Platform Event–Triggered Flow** .
3. For the platform event, select **User Service Presence Status Event (UsrSvcPresStatusEvent)**.
4. Select **Create**.
    
    This allows the Flow to run automatically when Salesforce receives an agent presence status event.