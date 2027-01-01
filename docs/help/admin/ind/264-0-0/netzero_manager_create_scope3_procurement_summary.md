---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33ad1470257e9477b079f4f8cd7e930de2be68a476dc7568487a9db517e0336e
title: Create a Scope 3 Procurement Summary Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_scope3_procurement_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_scope3_procurement_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e51c5e5ed4d483a9e1c11bdb6f543a29f0fcb08fd912d60c8a882dac99e1110
description: Create a record represents the amount that the organization spends for an individual procurement category. Scope 3 procurement summary quantifies the effect on atmospheric warming, represented in tonnes of carbon dioxide equivalent (tCO₂e) by using a matched emissions factor from an associated Procurement Emissions Factor Item record.
products:
  - Net Zero
release: "264"
---
# Create a Scope 3 Procurement Summary Record

Create a record represents the amount that the organization spends for an individual procurement category. Scope 3 procurement summary quantifies the effect on atmospheric warming, represented in tonnes of carbon dioxide equivalent (tCO₂e) by using a matched emissions factor from an associated Procurement Emissions Factor Item record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41913e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41913e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41913e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p>Net Zero Cloud Admin</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero
                Cloud Light</p>
            </td>

          </tr>
        </tbody>
      </table>

To create a scope 3 procurement summary record:

1. From Scope 3 Procurement Summaries, click **New**.
2. Enter a record name.
3. Select the year to adjust emissions factor rates for inflation.
4. Select the currency code.
5. Select a value for Scope 3 Carbon Footprint.
6. Enter information for any optional fields.
7. Save your changes.

- **[Create a Scope 3 Procurement Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_scope3_procurement_item.htm&release=264.0.0&type=5)**  
    Create a record for the procurement (corporate spending) entry records. Procurement is considered as the amount that the organization spends on goods and services.