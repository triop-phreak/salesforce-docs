---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82472ab8295137dc99fb5a3f411d2e0d039f8971577ba523646ded7218268943
title: Assign Leads to Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_partners_assign_leads.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_partners_assign_leads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a116192b07c588142eec14d4499cfe366d7741cad8eec4a2144c0e5256b79098
description: You can assign leads to partners or allow partners to drive their own lead queue.
products:
  - Experiences
release: "264"
---
# Assign Leads to Partners

You can assign leads to partners or allow partners to drive their own lead queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118429e68">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118429e68 ">To assign leads to partner users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118429e68 ">Edit on leads</td>

        </tr>
      </tbody>
    </table>

You can:

- Directly assign leads: Assign each lead to an individual partner user.
- Configure lead distribution: Assign leads to a lead queue and allow partner users to claim leads from the queue. The native Partner Central Experience Cloud site template provides the lead inbox component that you can use to pass leads to partners. Use lead assignment rules to automatically assign leads to partner users or queues based on certain properties of those leads.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note User actions in a site don’t trigger assignment rules.
- Configure deal registration: Allow partners to submit qualified or mature leads to get ahead of competitors.

Assigning a lead to a partner user or partner lead queue is just like assigning a lead to any other user or queue. Leads assigned directly to a user or a queue that is not part of the lead pool are shown on the site’s Leads page or tab. The partner user can see leads by selecting the appropriate list view. Until a partner user has reviewed a lead, it displays in bold, and is in the My Unread Leads list view.