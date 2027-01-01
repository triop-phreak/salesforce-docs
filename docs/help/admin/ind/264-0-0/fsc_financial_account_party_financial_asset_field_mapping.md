---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d275befe1fad096be451766d0d29383c2d5ca937199fb88ebf5684cd4ce50ccd
title: Field Mapping for Financial Account Party Financial Asset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_account_party_financial_asset_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_party_financial_asset_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f2fba6623e679c4d0bebecd1cecca78c5790cee7a1e9952b9c43dff5791d9cb
description: When you plan to migrate metadata and data for the Financial Account Party Financial Asset object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Financial Account Party Financial Asset

When you plan to migrate metadata and data for the Financial Account Party Financial Asset object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, details about a party asset associated with a financial account are represented using the fields within the Assets and Liabilities object. In the standard data model, these details are represented using a separate object known as Financial Account Party Financial Asset.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d265213e83">Managed Package API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d265213e86">Managed Package Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d265213e89">Standard API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d265213e92">Standard Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d265213e95">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e83 ">FinancialAccount__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d265213e86 ">Lookup (FinancialAccount__c)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e89 ">FinancialAccountId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e92 ">Lookup
            (FinancialAccount)</td>

          <td data-label="Notes" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d265213e95 ">The standard data model is a junction object that represents the
            association of a financial account and an asset.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e89 ">PartyFinancialAssetId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e92 ">Lookup
            (PartyFinancialAsset)</td>

        </tr>
        <tr class="">

          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e89 ">AssociationStartDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e92 ">Date</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e89 ">AssociationEndDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e92 ">Date</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e89 ">PledgedAmount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e92 ">Currency
            (16, 2)</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e89 ">AssociationType</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e92 ">Picklist</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e83 ">Name</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e86 ">String</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e89 ">Name</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e92 ">Auto Number </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d265213e95 ">—</td>

        </tr>
      </tbody>
    </table>