---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c990bc74a216c6df7d7b528c64103db9e118b36694babccf9f0db669eba635ef
title: Assign Incidents Automatically to the Right Queue with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_einstein_inc_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_inc_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 126ac0782969eb6521ab4d3041b711d65553daf30c4a14a18cbbd1b6e79d6eac
description: Speed up your IT managers' issue resolution time and assign incidents accurately with Einstein. Einstein uses the incident details and other insights from recent incidents to recommend the most suitable queue, even for incidents that are already assigned.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Assign Incidents Automatically to the Right Queue with Einstein

Speed up your IT managers' issue resolution time and assign incidents accurately with Einstein. Einstein uses the incident details and other insights from recent incidents to recommend the most suitable queue, even for incidents that are already assigned.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84257e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84257e71 ">To assign incidents using Einstein:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84257e71 ">Prompt Template User permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, go to Agentic IT Service Desk.
2. On the Incidents tab, open a record from the All list view.
3. From the quick actions menu, select **Assign with Einstein**.
    
    Einstein analyzes fields in the incident record (such as subject, description, and category) and assigns a fulfiller based on similar past records.
4. Click **Okay**.
    
    On the Details tab, the Incident Owner field is updated.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

John is an Incident Manager at Cumulus Bank. Smith is an Incident Fulfiller in Network domain. An incident is created by an employee with these details.

- Incident Number: INC0001
- Subject: Can't Access Shared Drive
- Category: Network

Based on assignment rules setup by the admin, the incident is initially assigned to the group IT Support L1 Queue. John recognizes the issue as a complex network problem due to frequent VPN disconnections when working from home. He adds the description to the incident record to describe the root cause of the issue.

John clicks Assign with Einstein on the incident record. Einstein uses Data 360 to analyze key fields and historical incidents, giving more weight to the description, which mentions VPN disconnections and working from home. Einstein recommends reassigning INC-0001 to the appropriate queue of network specialists who have resolved 12 similar VPN-related incidents 40% faster than the total team average.

Incident owner automatically changes from IT Support L1 Queue to IT network resolution group.

![Assign Incident with Einstein](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_assign_inc_with_einstein.png)