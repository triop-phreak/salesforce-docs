---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7efff8e68408f03599ca0a1abaf01223083760ec11ded297f44cf3ad0b56160
title: Modify Leads Attention Value
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_analytics_app_modify_leadsattentionvalue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_analytics_app_modify_leadsattentionvalue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8d93949bbb486436806a4cd4bbc5a862216aa4cb5fd0f48085b6a57ed6eda45
description: Analytics for Automotive categorizes the leads as needing attention if the revenue amount is more than a specific amount. By default, the value is 20000. You can modify the default value based on your business needs.
products:
  - Automotive
release: "264"
---
# Modify Leads Attention Value

Analytics for Automotive categorizes the leads as needing attention if the revenue amount is more than a specific amount. By default, the value is 20000. You can modify the default value based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where Automotive Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94471e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94471e66 ">To edit default values in Analytics for Automotive app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94471e66 ">CRM Analytics Plus Admin and Manufacturing Analytics Admin</td>

          </tr>
        </tbody>
      </table>

To modify the default value:

1. Open **Automotive Analytics** recipe, search, and find **Transform: Calculate LeadAmount** node.
2. Click **Edit Transformation for Formula 2** (case statement condition: LeadAmount > 20000 then 1 else 0 end).
3. Replace 20000 with the required amount in the Expression editor.
4. Click **Apply**.
5. Click **Save**.