---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f83ddf6bdf7b7351fc637aee0552930d963e0f5963dc78a60adbbbab70e7246
title: Packaged Rollup By Lookup Configurations (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_rbl_packaged_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_packaged_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bedc0d30aa21c995c6bc00144fd960e7d1a30afbcf7a3b8426c70581889d703
description: Financial Services Cloud supports these packaged RBL configurations.
products:
  - Financial Services
release: "264"
---
# Packaged Rollup By Lookup Configurations (Managed Package)

Financial Services Cloud supports these packaged RBL configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

There are three types of RBL configurations:

- Household. These group-level rules use the Household\_\_c custom field on the following objects: Assets and Liabilities, Claims, Financial Accounts, and Insurance Policies. They aggregate information at the household level.
- Financial Account. These client-level rules use the PrimaryOwner\_\_c and JointOwner\_\_c custom fields on the Financial Account and Assets and Liabilities objects. They aggregate information for the primary owner and for a single joint owner.
- Financial Account Role. These client-level rules use the RelatedAccount\_\_c custom field on the Financial Account Role object. They aggregate Financial Account information for the primary owner and for multiple joint owners.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_warning.png)

Warning We don’t recommend or provide support for creating or customizing Financial Services Cloud RBL rules.

All financial account (FA) type rules have corresponding financial account role (FAR) type rules to support rollups for multiple joint owners. You can enable either the FA or FAR version of the RBL rule, but not both. For example, you can enable RBLForFARForFinAcctsClientPrimaryOwner instead of RBLForFinAcctsClientPrimaryOwner.

FA, FAR, and HH types often share the Account rollup field for primary owner. For example, RBLforAUMClientPrimaryOwner (FA), RBLForFARforAUMClientPrimaryOwner (FAR), and RBLforAUMHH (HH) rules all roll up to the TotalAUMPrimaryOwner\_\_c field on the Account object. As a result, you can activate only one of these rules at a time. Otherwise inaccurate aggregations can occur.

All group or household (HH) type rules support RBL calculations for the Primary Owner's Primary Group only.

RBL rules require processing power. To optimize performance, only activate those rules that support your business needs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="RBL Rules">
      <caption>RBL Rules</caption>
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d269489e122">
            <p>Rule</p>
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d269489e127">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d269489e130">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d269489e133">Rolled Into</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLforAUMClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial Accounts
              with Managed set to True where Client is Joint Owner on the Financial Account. One
              Joint Owner only.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalAUMJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLforAUMClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial Accounts
              with Managed set to True where Client is Primary Owner on the Financial Account.
              Denotes Assets under Management.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalAUMPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLforAUMHH</p>
            <p style="margin-bottom:0;">Group-level aggregation of all Financial Accounts balances with
              Managed set to True. Denotes assets under management.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalAUMPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForBankingClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with record type Banking Account, Checking Account and Savings Account
              where Client is Joint Owner on the Financial Account. One Joint Owner
              only.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalBankDepositsJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForBankingClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with record type Banking Account, Checking Account and Savings Account
              where Client is Primary Owner on the Financial Account.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalBankDepositsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForBankingHH</p>
            <p style="margin-bottom:0;">Group-level aggregation of all Financial Account balances with
              record type Banking Account, Checking Account, and Savings Account.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalBankDepositsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForClaimPaidHH</p>
            <p style="margin-bottom:0;">Group-level aggregation of total amount paid for claims
              raised against policies owned by the policyholder’s primary household.This rollup
              includes the amount paid for a claim only if the associated policy is
              active.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Claim</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalClaimAmountPaid__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARforAUMClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with Managed set to True where Client is designated as a Joint Owner on
              Financial Account Role. Multiple Joint Owners supported.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalAUMJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARforAUMClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with Managed set to True where Client is designated as the Primary Owner on
              Financial Account Role. Summary denotes Assets under Management.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalAUMPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForFinAcctsClientHeldJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all
              Financial Accounts with Held Away set to False where Client is designated as a Joint
              Owner on Financial Account Role. Multiple Joint Owners supported.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalHeldFinAcctsJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForFinAcctsClientHeldPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all
              Financial Accounts with Held Away set to False where Client is designated as the
              Primary Owner on Financial Account Role.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalHeldFinAcctsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForFinAcctsClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts balances where Client is designated as a Joint Owner on Financial Account
              Role. Multiple Joint Owners supported.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalFinAcctsJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForFinAcctsClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all
              Financial Accounts balances where Client is designated as the Primary Owner on
              Financial Account Role.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalFinAcctsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForInsuranceClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with record type Insurance Policy where Client is designated as a Joint
              Owner on Financial Account Role. Multiple Joint Owners supported.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalInsuranceJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForInsuranceClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all
              Financial Accounts with record type Insurance Policy where Client is designated as
              the Primary Owner on Financial Account Role.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalInsurancePrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForInsurancePremium</p>
            <p style="margin-bottom:0;">Client-level aggregation of all premiums for all
              Financial Accounts with record type Investment Account where Client is designated as
              the Related Account on Financial Account Role.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalPremium__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForInvestmentsClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all
              Financial Accounts with record type Banking Account, Checking Account and Savings
              Account where Client is designated as a Joint Owner on Financial Account Role.
              Multiple Joint Owners supported.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalInvestmentsJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForInvestmentsClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all
              Financial Accounts with record type Banking Account, Checking Account and Savings
              Account where Client is designated as the Primary Owner on Financial Account
              Role.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalInvestmentsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForLastTransactionDateHH</p>
            <p style="margin-bottom:0;">Group-level summary of the Last Transaction
              Date for all associated Financial Accounts.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">LastTransactionDatePrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForLastTransactionDateJointOwner</p>
            <p style="margin-bottom:0;">Client-level summary of the Last
              Transaction Date for all associated Financial Accounts where Client is designated as
              a Joint Owner on Financial Account Role. Multiple Joint Owners
              supported.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">LastTransactionDateJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForLastTransactionDatePrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level summary of the Last
              Transaction Date for all associated Financial Accounts where Client is designated as
              a Primary Owner on Financial Account Role.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">LastTransactionDatePrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForTotalBankDepositsJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all
              Financial Accounts with record type Investment Account where Client is designated as
              a Joint Owner on Financial Account Role. Multiple Joint Owners
              supported.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalBankDepositsJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForTotalBankDepositsPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all
              Financial Accounts with record type Investment Account where Client is designated as
              the Primary Owner on Financial Account Role.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalBankDepositsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForTotalNumberOfAccountsJointOwner</p>
            <p style="margin-bottom:0;">Client-level summary of the number
              of all associated Financial Accounts where Client is designated as a Joint Owner on
              Financial Account Role. Multiple Joint Owners supported.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalNumberOfFinAccountsJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForTotalNumberOfAccountsPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level summary of the
              number of all associated Financial Accounts where Client is designated as a Primary
              Owner on Financial Account Role.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalNumberOfFinAccountsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForTotalOutstandingCreditJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of total
              outstanding credit balances of all Financial Accounts with record type Credit Card,
              Mortgage, HELOC, LoanAccount, AutoLoan where Client is designated as a Joint Owner
              on Financial Account Role. Multiple Joint Owners supported.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalOutstandingCreditJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFARForTotalOutstandingCreditPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of
              total outstanding credit balances of all Financial Accounts with record type Credit
              Card, Mortgage, HELOC, LoanAccount, AutoLoan where Client is designated as a Primary
              Owner on Financial Account Role.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FAR</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account Role</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalOutstandingCreditPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFinAcctsClientHeldJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with Held Away set to False where Client is Joint Owner on the Financial
              Account. One Joint Owner only.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalHeldFinAcctsJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFinAcctsClientHeldPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with Held Away set to False where Client is Primary Owner on the Financial
              Account.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalHeldFinAcctsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFinAcctsClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Account balances where Client is Joint Owner on the Financial Account. One Joint
              Owner only.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalFinAcctsJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFinAcctsClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Account balances where Client is Primary Owner on the Financial Account.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalFinAcctsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFinAcctsHHHeld</p>
            <p style="margin-bottom:0;">Group-level aggregation of all Financial Accounts balances
              with Held Away set to False.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalHeldFinAcctsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForFinAcctsHHTotal</p>
            <p style="margin-bottom:0;">Group-level aggregation of all Financial Account
              balances.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalFinAcctsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForGWPHH</p>
            <p style="margin-bottom:0;">Group-level aggregation of total premium for active policies owned
              by the policyholder’s primary household.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Insurance Policy</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalHouseholdPremiums__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForInsuranceClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with record type Insurance Policy where Client is Joint Owner on the
              Financial Account. One Joint Owner only.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalInsuranceJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForInsuranceClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with record type Insurance Policy where Client is Primary Owner on the
              Financial Account.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalInsurancePrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForInsuranceHH</p>
            <p style="margin-bottom:0;">Group-level aggregation insurance amounts for all Financial
              Accounts with record type Insurance Policy.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalInsurancePrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForInsurancePremiumHH</p>
            <p style="margin-bottom:0;">Group-level aggregation premiums of all Financial
              Accounts with record type of Insurance Policy.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalPremium__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForInvestmentsClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with record type Investment Account where Client is Joint Owner on the
              Financial Account. One Joint Owner only.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalInvestmentsJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForInvestmentsClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level aggregation of all Financial
              Accounts with record type Investment Account where Client is Primary Owner on the
              Financial Account.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">FA</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalInvestmentsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForInvestmentsHH</p>
            <p style="margin-bottom:0;">Group-level aggregation of all Financial Account balances
              with record type Investment Account.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalInvestmentsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForLiabilitiesClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level summary of all non-financial
              liabilities where Client is Joint Owner.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">--</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Assets and Liabilities</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalLiabilitiesJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForLiabilitiesClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level summary of all non-financial
              liabilities where Client is Primary Owner.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">--</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Assets and Liabilities</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalLiabilitiesPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForLiabilitiesHH</p>
            <p style="margin-bottom:0;">Client-level summary of all non-financial liabilities where
              Client is Primary Owner.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Assets and Liabilities</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalLiabilitiesPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForNonfinAssetsClientJointOwner</p>
            <p style="margin-bottom:0;">Client-level summary of all non-financial
              assets where Client is Joint Owner.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">--</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Assets and Liabilities</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalNonfinancialAssetsJointOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForNonfinAssetsClientPrimaryOwner</p>
            <p style="margin-bottom:0;">Client-level summary of all non-financial
              assets where Client is Primary Owner.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">--</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Assets and Liabilities</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalNonfinancialAssetsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForNonfinAssetsHH</p>
            <p style="margin-bottom:0;">Group-level summary of all non-financial
              assets.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Assets and Liabilities</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalNonfinancialAssetsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForTotalNumberClaimHH</p>
            <p style="margin-bottom:0;">Group-level summary of the number of claims raised
              against policies owned by the policyholder’s primary household.This rollup includes
              a claim only if the associated policy is active.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Claim</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">ClaimsOnHouseholdPolicies__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForTotalNumberOfAccountsBankerHH</p>
            <p style="margin-bottom:0;">Group-level summary of the number of all
              associated Financial Accounts.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalNumberOfFinAccountsPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForTotalNumberPoliciesHH</p>
            <p style="margin-bottom:0;">Group-level summary of the number of active
              policies owned by the policyholder’s primary household.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Insurance Policy</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">HouseholdPolicies__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForTotalOutstandingCreditBankerHH</p>
            <p style="margin-bottom:0;">Group-level aggregation of total
              outstanding credit balances of all Financial Accounts with record type Credit Card,
              Mortgage, HELOC, LoanAccount, or AutoLoan.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">HH</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Financial Account</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalOutstandingCreditPrimaryOwner__c</td>

        </tr>
        <tr class="">
          <td data-label="RuleDescription" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e122 ">
            <p>RBLForTotalRevenueBanker</p>
            <p style="margin-bottom:0;">Client-level summary of all Revenues.</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e127 ">--</td>

          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e130 ">Revenue</td>

          <td data-label="Rolled Into" class="slds-cell-wrap" style="vertical-align:top;" headers="d269489e133 ">TotalRevenue__c</td>

        </tr>
      </tbody>
    </table>