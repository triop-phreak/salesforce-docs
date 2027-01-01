---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9096aad52f85be55d5e906ca79e1b78d17fc4342ee3bccb36ab3a7d6fb595f59
title: Field Mapping for Issued Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_issued_card_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_issued_card_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9388f66dbb7eff7cdbd87bd162bb6b1ce70a67f240f7d41b995697a3a25852e
description: When you plan to migrate metadata and data for the Issued Card object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Issued Card

When you plan to migrate metadata and data for the Issued Card object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, card details are represented using the Card object. In the standard data model, card details are represented using the Issued Card object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78475e80">Managed Package API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78475e83">Managed Package Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78475e86">Standard API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78475e89">Standard Data Type</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">AccountHolder__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">Lookup (Account)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">Account</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Lookup (Account)</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">Active__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">Checkbox</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">Status</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Picklist</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">BinNumber__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">Number</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">BankIdentificationNumber</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Text</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">FinancialAccount__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">MasterDetail (FinancialAccount__c)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">FinancialAccount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Lookup (FinancialAccount)</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">OwnershipType__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">SourceSystemId__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">Text</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">SourceSystemIdentifier</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">External Lookup</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d78475e80 ">ValidUntil__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d78475e83 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">ValidUntilMonth</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Text</td>

        </tr>
        <tr class="">
          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">ValidUntilYear</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Text</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">Product</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Lookup
            (Product)</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">LastDigitsCardNumber</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Text</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">NameOnCard</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Text</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">IssueDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Date</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">ExpiryDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Date</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">ValidFromMonth</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Text</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">ValidFromYear</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Text</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">Type</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Picklist</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">PaymentNetwork</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Picklist</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">Format</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Picklist</td>

        </tr>
        <tr class="">

          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e80 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e83 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e86 ">Name</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78475e89 ">Auto Number</td>

        </tr>
      </tbody>
    </table>