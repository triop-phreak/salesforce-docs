---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4846008e88f95f446c9c6bbc67c9fa634b357b7a4513febf186c19906a5b655
title: Assign API Permissions for Agentic Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/assign_api_permissions_for_agentic_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.assign_api_permissions_for_agentic_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 650d9cd47877fe68aa26a873a0e1a058ee9dd92dac7434d332c3c6688ffefa3b
description: Assign the mandatory permissions required for portal users to access the Smart Search Assistance sub-agent.
products:
  - Experiences
release: "264"
---
# Assign API Permissions for Agentic Search

Assign the mandatory permissions required for portal users to access the Smart Search Assistance sub-agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70411e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70411e66 ">To API Enabled</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70411e66 ">System Permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70411e66 ">To manage Permission Sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70411e66 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find box and select **Permission Sets.**
2. Select the permission set assigned to your Experience Cloud site users.
3. Under System Permissions, select **Edit**.
4. Select **API Enabled**.
5. Save your changes.
    
    Without this permission, the FastSearch API cannot return data, and the agent will show empty responses.