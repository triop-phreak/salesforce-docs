---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac910fa474b98e154d9c8ef64e35f6313eee8df03e853995e17e5c31f816aea6
title: Assign Licenses and Permissions for Generative AI Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2aa0115956c9bc55761702c065c547f07f02fc22aa41420499bf523c6d25ef36
description: To let healthcare users see generative AI summaries on member, patient, and provider records, confirm that your org has the required add-on licenses, then assign the permission set licenses to each healthcare user.
products:
  - Health
release: "264"
---
# Assign Licenses and Permissions for Generative AI Summaries

To let healthcare users see generative AI summaries on member, patient, and provider records, confirm that your org has the required add-on licenses, then assign the permission set licenses to each healthcare user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181355e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181355e64 ">To assign permission set licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181355e64 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181355e64 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181355e64 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Confirm that your org has these add-on licenses.

Required add-on licenses  
| Category | Add-on licenses |
| --- | --- |
| Health Cloud | Health Cloud |
| Agentforce | Einstein GPT Platform, Einstein GPT Prompt Builder, Einstein GPT Copilot, Agentforce Service Agent, Agentforce Service Agent Manager, Agentforce for Health Cloud, Agentforce Employee Agent, Embedded Service Messaging |
| Data Cloud | Data Cloud Starter, Data Cloud Dynamic Data Masking, Data Cloud Granular Access Control |

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a healthcare user.
3. In the Permission Set License Assignments related list, select **Edit Assignments**.
4. Move these permission set licenses to the Enabled list.
    - Health Cloud AI Assistive Agent
    - Embedded Service Messaging User
5. Save your changes.
6. Repeat these steps for each healthcare user who works with generative AI summaries.