---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3badf747ac84c3a5145b569912ec67cc75af2a64d0b5e7c84b66f7a07d15f989
title: Track the Status of Your Hardware Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_track_rqst.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_track_rqst.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6934251518208c552aedabdf7eb1ef97cbe2907c6e88f249e428cf31fc72401
description: Monitor the real-time progress of your hardware requests. Stay updated through automated notifications.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Track the Status of Your Hardware Request

Monitor the real-time progress of your hardware requests. Stay updated through automated notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58605e74">Permissions Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d58605e74 "><strong>Permission set license</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58605e74 ">AI for Employee Portal</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d58605e74 "><strong>User permission</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58605e74 ">Use AI in Employee Portal</td>

          </tr>
        </tbody>
      </table>

Submitting a hardware request, refresh, or reclaim triggers a service request. Track this request through its lifecycle to monitor shipping or approval updates.

1. Open the **Agentforce Employee Portal**.
2. Select **My Tickets**.
3. Find your hardware request in the list and review its current **Status**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note Service requests follow a unified status lifecycle:
    
    - **Submitted**: The system receives your request and awaits review.
    - **Approved**: A manager or admin authorizes the request.
    - **Assigned**: An IT fulfiller manages your request.
    - **In Progress**: IT sources your hardware or prepares the shipment.
    - **Completed**: IT delivers your hardware or processes the return.

**Notifications**

Check for real-time notifications in **email**, **Slack**, or **Microsoft Teams**. The system automatically sends updates when an admin approves, rejects, ships, or holds your request.

#### See Also

- [Service Requests for IT Asset Management](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_srvc_rqst.htm&release=264.0.0&type=5 "Streamline IT hardware and service fulfillment with direct employee self-service channels.")
- [Request Management for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_parent.htm&release=264.0.0&type=5 "Help employees request essential IT services and get technical support through their preferred self-service channels. Your employees can submit requests by using the employee portal, Slack, Teams, or Agentforce. This standardized approach captures every request accurately and routes it to the correct fulfillment team for prompt resolution. For example, employees can request VPN access or a new laptop without needing to contact the IT help desk directly.")