---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94a80cba87e16fafbbe9ba0a043ea892f6ec832f5a5462ba5466f8b24dfd1bed
title: Assign Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_agentforce_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_agentforce_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5100a5c278914d1ad6811620fda253074fe2539c78d96162b27e6f9b7b95693
description: Assign admins the permission sets that they require to set up and use KAM Agent.
products:
  - Consumer Goods
release: "264"
---
# Assign Permissions

Assign admins the permission sets that they require to set up and use KAM Agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on licenses</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96079e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96079e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96079e72 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click a user record.
3. Under Permission Set Assignments select **Edit Assignments**.
4. For system admins, move these permission sets to the Enabled Permission Sets list:
    - TPM Master Data Admin
    - TPM Standard Object Admin
5. For your users, move the Access CGCloud AI Assistive Agent permission set to the Enabled Permission Sets list:
6. Save your changes.