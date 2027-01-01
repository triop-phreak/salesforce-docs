---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ae9090e9bfc647abea0581ba098294ff9997660a19d53e99d1019e59548b017
title: Field Mapping for Financial Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_account_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca66e2a3fc91a91d23350adb4676acb06101be75538a7bbfe69302ead7b33f76
description: When you plan to migrate metadata and data for the Financial Account object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Financial Account

When you plan to migrate metadata and data for the Financial Account object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Financial account details are represented using the Financial Account object both in the Financial Management Cloud managed package and in the standard data model.

This table provides the field mapping for the Financial Account object.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31910e83">Managed Package API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31910e86">Managed Package Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31910e89">Standard API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31910e92">Standard Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31910e95">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">FinancialAccountNumber__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80) (External ID)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">FinancialAccountNumber</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Text (255)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">CloseDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">ClosingDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Date</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">OpenDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">OpeningDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Date</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Name__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">Name</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Text (255)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">HeldAway__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Checkbox</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">IsHeldAway</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Checkbox</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">OverdraftAllowed__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Checkbox</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">IsOverdraftAllowed</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Checkbox</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">OwnerId__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Lookup
            (User, Group)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">OwnerId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Lookup (User, Group)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PaymentDueDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">PaymentDueDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Date</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PolicyTerm__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">Term</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Number (9, 0)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">ProductName__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Lookup
            (Product)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">ProductId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Lookup (Product)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">RecordTypeId__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Record Type</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">The Record Type field isn’t available in the standard data model. To transfer the
            fields and sections from your page layout to separate components in the Lightning App
            Builder, you can use dynamic forms.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">RenewalDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">RenewalDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Date</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">SourceSystemId__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text
            (100) (External ID)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">SourceSystemIdentifier</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">External Lookup</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Status__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">Status</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Picklist</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">TotalCreditLimit__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency
            (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">CreditLimit</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Currency (16,2)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">RecordTypeName__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Formula
            (Text)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">Type</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Picklist</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">FinancialAccountType__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>


          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Address1__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d31910e95 ">The standard Financial Account object doesn’t contain address-related
            fields. Instead, the standard data model has an object called Financial Account Address
            specifically for capturing address details.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Address2__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">City__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Country__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PostalCode__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (20)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">State__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (20)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Balance__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">The standard Financial Account object doesn’t contain balance-related fields. Instead,
            the standard data model has an object called Financial Account Balance specifically for
            capturing financial balance details.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">CashBalance__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">In the standard data model, cash balance is represented as a picklist option within the
            Type field of the Financial Account Balance object.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">InterestBalance__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">In the standard data model, interest balance is represented as a picklist option within
            the Type field of the Financial Account Balance object.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">EscrowBalance__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">In the standard data model, escrow balance is represented as a picklist option within
            the Type field of the Financial Account Balance object.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">AvailableCredit__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">CurrentPostedBalance__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PrincipalBalance__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">In the standard data model, principal balance is represented as a picklist option
            within the Type field of the Financial Account Balance object.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">BalanceLastStatement__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">MinimumPayment__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PendingDeposits__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PendingWithdrawals__c</td>


          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>


          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Type__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">BranchCode__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">BranchUnitId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Lookup (BranchUnit)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">BranchName__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">BranchUnitId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Lookup (BranchUnit)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">InsurancePaidYearToDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">InsurancePaidYearToDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Currency (16,2)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">InterestPaidYearToDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">InterestPaidYearToDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Currency (16,2)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PrincipalPaidYearToDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">PrincipalPaidYearToDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Currency (16,2)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PropTaxPaidYearToDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">PropertyTaxPaidYearToDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Currency (16,2)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PrimaryOwner__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Lookup (Account)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">JointOwner__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Lookup (Account)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">AccrualFrequency__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">AccruedInterest__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">ApplicationDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">APY__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Percent (3,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">AssetRebalance__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Checkbox</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">AverageBalance__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">BalanceLastStatement__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">BookedDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">CashLimit__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">FinancialAccountChargesAndFees__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Lookup (Charges and Fees)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">ClosureReason__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">CollateralDesc__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (255)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">CreatedByMe__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Formula (Number)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">DailyWithdrawalLimit__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Description__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text Area (255)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Discretionary__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Checkbox</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">DrawPeriodMonths__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Number (3, 0)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">ExpectedCloseDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">HardwareSerial__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (255)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">HouseHold__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Lookup (Account)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">IncomingVolume__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Number (18, 0)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">InsurancePolicy__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Lookup (Insurance Policy)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">InsuredAmount__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">InterestRate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Percent (3,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">InterestRate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Number (16, 2) </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">InvestmentObjectives__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">LastTransactionDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date/Time</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">LastUpdated__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">LienHolder__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (200)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">LoanAmount__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">LoanEndDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">LoanTermMonths__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">double</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">MinimumBalance__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">ModelPortfolio__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">NextStatementDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Nickname__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">HoldingCount__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Roll-up
            Summary (COUNT financial holding)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">OutgoingVolume__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Number (18, 0)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">OverdraftProtection__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Checkbox</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">OverdraftLinkedAccount__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Lookup (Account)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">OwnerType__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (18)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Ownership__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PaperlessDelivery__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Checkbox</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PaymentAmount__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PaymentFrequency__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Performance1Yr__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Percent (3,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Performance3Yr__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Percent (3,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PerformanceMTD__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Percent (3,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PerformanceQTD__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Percent (3,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PerformanceYTD__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Percent (3,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Premium__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PrimaryBankerIdentifier__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">PrimaryBankerName__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">RebalanceFrequency__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">RepaymentPeriodMonths__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Number (3, 0)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">RoutingNumber__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (40)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">SecondaryBankerIdentifier__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">SecondaryBankerName__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">ServiceProvider__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">ServiceType__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">FinancialAccountSource__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">Stage__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">StatementFrequency__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">TargetLimit__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Number (18, 0)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">TaxID__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Text (80)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">TaxStatus__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">TermDepositMaturityDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">TimeHorizon__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">TotalHoldAmount__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Currency (16,2)</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">TotalHoldAmountAsOfDate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">Date</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">BankerId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Lookup (Banker)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">DownPaymentAmount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Currency (16,2)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">MaturityDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Date</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">PrincipalAmount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Currency (16,2)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">RelatedFinancialAccountId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Lookup (FinancialAccount)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">TotalOutstandingAmount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Currency (16,2)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">AmountDue</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Currency (16, 2)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">AmountPastDue</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Currency (16, 2)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">This field is available only with the Automotive Cloud add-on.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">DaysPastDue </td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Number (9, 0) </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">This field is available only with the Automotive Cloud add-on.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">InterestType</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Picklist</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e89 ">RemainingDuration </td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e92 ">Number (9, 0) </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31910e95 ">This field is available only with the Automotive Cloud add-on.</td>

        </tr>
      </tbody>
    </table>