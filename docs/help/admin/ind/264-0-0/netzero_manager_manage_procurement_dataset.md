---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c9c8eb6e7dfe5db8fbfdd4edfbabae4bb587a3af20ccffabddafbb22f1223c1
title: Manage Scope 3 Procurement Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_manage_procurement_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_procurement_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d08555ecfbc91ecbd6a34fec5041e9d46f9655d23e51188d651452ef02ac736
description: Load and match your Scope 3 Procurement Summary to calculate and categorize your scope 3 emissions impact.
products:
  - Net Zero
release: "264"
---
# Manage Scope 3 Procurement Summary

Load and match your Scope 3 Procurement Summary to calculate and categorize your scope 3 emissions impact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42992e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42992e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42992e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

You can get Scope 3 procurement summary, containing your organization’s spending amounts by category, from suppliers or financial systems. Spending is categorized using the spending category fields, which vary across scope 3 procurement summaries.

Scope 3 procurement summary is matched to a procurement emissions factor sets’ emissions factors to calculate the carbon emissions and categorize the emissions into green house gas (GHG) scope 3 categories. The categorized amounts are aggregated to the related carbon footprint.

- **[Load Scope 3 Procurement Summary](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_procurement_datasets.htm&release=264.0.0&type=5)**  
    To measure your scope 3 emissions impact, create your scope 3 procurement summary.
- **[Match Procurement Data to Emission Factors](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_link_to_emission_factors.htm&release=264.0.0&type=5)**  
    To convert spent amounts into scope 3 emissions and to categorize the emissions into greenhouse gas (GHG) categories, match procurement data to emissions factor data.