---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dbb97f25eaf2fd6231b630e06bbb9ab60041f47dc7a23fdc1814b24e6aff2c2
title: Field Mapping for Financial Account Fee
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_account_fee_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_fee_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a8dd3581b2de28f185d49d18a32876c8c174a462be256d2a8e48349ec84ea93
description: When you plan to migrate metadata and data for the Financial Account Fee object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Financial Account Fee

When you plan to migrate metadata and data for the Financial Account Fee object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, financial fee details are represented using the Charges and Fees object. In the standard data model, these details are represented using the Financial Account Fee object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:24.957555178268247%">
        <col style="width:20.373514431239386%">
        <col style="width:16.97792869269949%">
        <col style="width:18.845500848896435%">
        <col style="width:18.845500848896435%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202604e83">Managed Package API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202604e86">Managed Package Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202604e89">Standard API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202604e92">Standard Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202604e95">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">CashAPRType__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Picklist</td>


          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">APRType__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Picklist</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">BalanceTransferAPR__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Percent</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">CashAPR__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Percent</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">—</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">InterestRate__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Percent</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Rate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Percent
            (5, 5)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">APR__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Percent</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">—</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">&nbsp;</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">ATMFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

          <td data-label="Notes" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d202604e95 ">The Financial Account Fee object uses a combination of Type and Amount
            fields to represent all
            types
            of fees and charges.</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">AnnualAccountCharge__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">AnnualMembershipFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">CashAdvanceFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">ForeignTransactionFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">InsufficientFundsFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">LatePaymentFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">MaximumTransactionFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">MonthlyServiceFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">OverdraftFees__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">ReplacementCardFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">ReturnedCheckFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">StatementFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">StopPaymentFee__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">Currency</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Type, Amount</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist, Currency</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">SourceSystemId__c</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">String</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">SourceSystemIdentifier</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">External Lookup</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">FinancialAccountId</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Master-Detail (Financial Account)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">ProductFee</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Lookup (ProductFee)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">StartDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Date</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">EndDate</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Date</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Frequency</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Picklist</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Managed Package API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e83 ">—</td>

          <td data-label="Managed Package Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e86 ">—</td>

          <td data-label="Standard API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e89 ">Name</td>

          <td data-label="Standard Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e92 ">Auto Number </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d202604e95 ">—</td>

        </tr>
      </tbody>
    </table>