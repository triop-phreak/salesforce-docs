---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b42a7d21a7e21ef31b95364caa67067a8e93e4850bd5022a45f5960744e13a9
title: Add the Flows to Your Guest Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_add_flows_to_guest_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_add_flows_to_guest_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4455c1e55dea91777e2bb87da898294690a25b8c7e98ca1bafc68ef7ae3e56e
description: Add the flows directly to your guest Experience Cloud pages.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Add the Flows to Your Guest Pages

Add the flows directly to your guest Experience Cloud pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9736e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e64 ">To set up guest scheduling flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e64 ">Customize Application AND Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e64 ">To let guests use the flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e64 ">Workforce Scheduling Guest User and Composable Case Management Scheduling for
              Guest Users permission sets</td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, open the guest page where visitors schedule appointments.
2. Add a **Flow** component and select your cloned **Schedule New Appointment** flow.
3. On the page where visitors manage an existing appointment, add a **Flow** component and select your cloned guest modification flow.
4. Publish the site.
5. In a private or incognito browser window, open the guest page and confirm that a guest can book, reschedule, and cancel an appointment. Confirm the emailed passcode is required before a booking saves.