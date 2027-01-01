---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21618411e97e06ef53a22bab045581124408c6c441733947a784aeae4bc58236
title: Assign Permission Sets to Consumer Goods Cloud’s Einstein Generative AI Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_assign_permsets_embedded_ai_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_permsets_embedded_ai_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 785daaace5354a408436552cc5c3577d81840a7ca9cfd125fc57d3246840f599
description: Provide users with the required permission sets to access and use the Einstein generative AI features in Consumer Goods Cloud.
products:
  - Consumer Goods
release: "264"
---
# Assign Permission Sets to Consumer Goods Cloud’s Einstein Generative AI Users

Provide users with the required permission sets to access and use the Einstein generative AI features in Consumer Goods Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consider Goods Cloud, Agentforce for Consumer Goods and the <a href="https://help.salesforce.com/s/articleView?id=ind.cg_licenses_embeddedai.htm&amp;release=264.0.0&amp;type=5" title="To prepare your Salesforce org for the generative AI capabilities available in Consumer Goods Cloud, make sure you have the required licenses for your Salesforce org.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37500e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37500e71 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37500e71 ">
              <p>Assign Permission Sets</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

To assign permission sets to users:

1. In Setup, find and select **Users**.
2. Select the appropriate user.
3. In the Permission Set Assignments related list, click **Edit Assignment**.
4. Move these permission sets to the Enabled Permission Sets list for an admin user:
    
    - Einstein for Service Innovations
    - Prompt Template Manager
    - Action Plans
    - Industries Visit
    - LightningRetailExecutionPlus or LightningRetailExecutionStarter or LightningRetailExecutionMerchandiser or LightningRetailExecutionContractor
    - CGCloud AI Assistive Agent Add On
5. Move these permission sets to the Enabled Permission Sets list for a user:
    
    - Einstein for Service Innovations
    - Prompt Template User
    - Action Plans
    - Industries Visit
    - LightningRetailExecutionPlus or LightningRetailExecutionStarter or LightningRetailExecutionMerchandiser or LightningRetailExecutionContractor
    - CGCloud AI Assistive Agent Add On
6. Save your changes.