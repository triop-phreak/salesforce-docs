---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b301a1ab9c776bcb2eb9e27eff679543e53939d4c7c118ea7502971d4f097b0
title: Field Mapping for Party Fincl Liability Addl Borrower
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_party_fincl_liability_addl_borrower_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_party_fincl_liability_addl_borrower_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dd1c5163dba040114b245e217e1f52141c7006e2f82965665568fed6ff4fa62
description: When you plan to migrate metadata and data for the Party Fincl Liability Addl Borrower object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Party Fincl Liability Addl Borrower

When you plan to migrate metadata and data for the Party Fincl Liability Addl Borrower object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, financial liability additional borrower details are represented using the fields within the Assets and Liabilities object. In the standard data model, these details are represented using a separate object known as Party Fincl Liability Addl Borrower.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107868e83">Managed Package API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107868e86">Managed Package Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107868e89">Standard API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107868e92">Standard Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107868e95">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e89 ">PartyFinancialLiability</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e92 ">Master-Detail
            (Party Financial Liability)</td>

          <td data-label="Notes" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d107868e95 ">The standard data model doesn't limit the number of borrowers. Each
            borrower of a liability is represented as a party fincl liability addl borrower
            record.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e83 ">JointOwner__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e86 ">Lookup (Account)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e89 ">AccountId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e92 ">Lookup (Account)</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e83 ">JointOwner__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e86 ">Lookup (Account)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e89 ">ContactId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e92 ">Lookup (Contact)</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e89 ">SharePercent</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e92 ">Percent (3, 5)</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e83 ">SourceSystemId__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e86 ">String</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e89 ">Source System Identifier</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e92 ">External Lookup</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e83 ">Name</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e86 ">String</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e89 ">Name</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e92 ">Auto Number </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d107868e95 ">—</td>

        </tr>
      </tbody>
    </table>