---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73128fd597be90b368d1881b9d2e7959fb1552162a0a16a77342a7700582f5af
title: Configure the Work Order Page Layout for Home Healthcare Visit Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_workorder_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_workorder_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c17acf6a144e153b997288d9364b65e94048369a7ffd5b50bf4a2dac696c0f1
description: Add the Pre-Work Brief Prompt Template ID and Post-Work Summary fields to the Work Order page so users can view and manage the pre-visit and post-visit summary respectively.
products:
  - Health
release: "264"
---
# Configure the Work Order Page Layout for Home Healthcare Visit Summary

Add the Pre-Work Brief Prompt Template ID and Post-Work Summary fields to the Work Order page so users can view and manage the pre-visit and post-visit summary respectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d223812e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d223812e66 ">To modify object configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d223812e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite: [Make sure that you've completed the generic setup of the Work Order page layout](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_configure_work_order.htm&type=5&language=en_US).

1. In Setup, go to the Object Manager and find Work Order.
2. Click **Page Layouts** and open the layout assigned to your care resources.
3. Click **Fields**.
4. Drag and drop the Pre-Work Brief Prompt Template ID and Post-Work Summary fields to the Salesforce Mobile and Lightning Experience Actions section. For example, Information.
5. Save your changes.
    
    Note: Make these changes to the other work order page layouts, as required.