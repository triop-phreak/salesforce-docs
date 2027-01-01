---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cdd67324315e08aeb80263c3a5c46f9c826e89eefe291bb055e53482d6bc2a2
title: Generate a Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_generate_a_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_generate_a_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6a71622c4d7d60a8b81bd484c24a97f7947c3c26193eb33a04b446e22457e0f
description: Obtain a summary on the Account or Claim record page by using the Generate functionality. The summary includes insurance policy details, active coverages, or claim specifics. This comprehensive overview enhances agent efficiency by reducing time spent in searching for information.
products:
  - Insurance
release: "264"
---
# Generate a Summary

Obtain a summary on the Account or Claim record page by using the Generate functionality. The summary includes insurance policy details, active coverages, or claim specifics. This comprehensive overview enhances agent efficiency by reducing time spent in searching for information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong class="uicontrol">REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_einstein_summary_add_ons_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users leverage Einstein generative AI in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong class="uicontrol">USER PERMISSIONS
                NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To use prompt
              templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template
              Manager permission set</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To use Einstein
              Summary component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Einstein for Service
              Innovations permission set</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the record's detail page.
2. From the dropdown on Einstein Summary in the record page, select the appropriate prompt template.
3. Click **Generate**.
    
    Einstein Summary generates and shows the summary.
4. To copy the summary, click **Copy**.