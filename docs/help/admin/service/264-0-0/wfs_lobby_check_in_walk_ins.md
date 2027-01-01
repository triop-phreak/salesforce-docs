---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95976a16a7d16f5e5a0eb33533ff5b81f3df9716efae593a3852528fd3a56316
title: Check In Walk-In Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_lobby_check_in_walk_ins.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_lobby_check_in_walk_ins.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 253c473b6f4cb5fa404a2d2e9db254433a63fdbfe750bf14e2aea27da394735e
description: When a participant —customer— arrives at a business location, a greeter captures their information and then assigns the participant to a waitlist based on their reason for visit.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Check In Walk-In Customers

When a participant —customer— arrives at a business location, a greeter captures their information and then assigns the participant to a waitlist based on their reason for visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24376e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24376e64 ">To view waitlists, check in customers, and create appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24376e64 ">Workforce Scheduling Lobby Greeter</td>

          </tr>
        </tbody>
      </table>

1. In an active waitlist, click **Check in**.
2. Select a participant type.
    
     
    | Option | Description |
    | --- | --- |
    | New Participant | A customer who needs your organization’s services for the first time. |
    | Existing Participant | A customer who already uses your organization’s services. |
    
    Based on the selected participant type, Workforce Scheduling shows the relevant fields.
3. If the participant is new, specify these details:
    1. Enter the participant's first name, last name, contact number, and email address.
    2. Select a work type group based on the participant’s reason for visit.
    3. If necessary, enter the participant's associated company and description about the visit.
    4. If necessary, select a service resource.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
        
        Note The Service Resource field only shows the service resources who have enrolled in the waitlist.
4. If the participant is existing, specify these details:
    1. Select a record type, and then select the participant record.
        
        The available record types are account, contact, and lead.
    2. Select a work type group based on the participant’s reason for visit.
    3. If necessary, enter a description about the visit.
    4. If necessary, select a service resource.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
        
        Note The Service Resource field only shows the service resources who have enrolled in the waitlist.
5. Check in the participant.
    
    Salesforce creates a service appointment record for the customer and adds the customer to a waitlist based on the selected work type group.