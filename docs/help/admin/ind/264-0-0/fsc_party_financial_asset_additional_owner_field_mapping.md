---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90fdf8f72337543397238e7b7707c04a2887fec1a16eeb15acee8e3058da61ab
title: Field Mapping for Party Financial Asset Additional Owner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_party_financial_asset_additional_owner_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_party_financial_asset_additional_owner_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a9100eef4371e28b21afe416ba47095947137d1cd5cabc2f7f32fca42d408d2
description: When you plan to migrate metadata and data for the Party Financial Asset Additional Owner object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Party Financial Asset Additional Owner

When you plan to migrate metadata and data for the Party Financial Asset Additional Owner object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, financial asset additional owner details are represented using the fields within the Assets and Liabilities object. In the standard data model, these details are represented using a separate object known as Party Financial Asset Additional Owner.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d262148e83">Managed Package API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d262148e86">Managed Package Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d262148e89">Standard API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d262148e92">Standard Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d262148e95">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e83 ">JointOwner__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e86 ">Lookup (Account)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e89 ">AccountId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e92 ">Lookup (Account)</td>

          <td data-label="Notes" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d262148e95 ">The standard data model doesn't limit the number of owners. Each owner of
            an asset is represented as a party financial asset additional owner record.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e83 ">JointOwner__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e86 ">Lookup (Account)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e89 ">ContactId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e92 ">Lookup (Contact)</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e89 ">OwnershipSharePercent</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e92 ">Percent
            (3, 5)</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e89 ">PartyFinancialAssetId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e92 ">Master-Detail
            (Party Financial Asset)</td>


          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e83 ">SourceSystemId__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e86 ">String</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e89 ">SourceSystemIdentifier</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e92 ">External Lookup</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e83 ">Name</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e86 ">String</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e89 ">Name</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e92 ">Auto Number</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d262148e95 ">—</td>

        </tr>
      </tbody>
    </table>