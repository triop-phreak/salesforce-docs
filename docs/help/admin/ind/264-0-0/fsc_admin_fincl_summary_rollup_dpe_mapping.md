---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26c616c437bc7ffe713d7635d3758e50319c988788f72468cd7008a015b968d6
title: Data Processing Engine Definition Mapping for Financial Summary Rollup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup_dpe_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_dpe_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d449730711ec7e1e28845e2f2f9becc371916aa70df3e78c84d2200491eaa182
description: Use the Data Processing Engine definition mapping between the managed package and standard definitions to effectively use the Financial Summary Rollup feature.
products:
  - Financial Services
release: "264"
---
# Data Processing Engine Definition Mapping for Financial Summary Rollup

Use the Data Processing Engine definition mapping between the managed package and standard definitions to effectively use the Financial Summary Rollup feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

In the Financial Services Cloud managed package, Rollup By Lookup (RBL) Rules help you create summary rollups for your customer's financial information. There are around 52 RBL configurations that aggregate financial information from Financial Account and related managed package objects. With the enhanced RBL framework, you can convert the RBL rules into Data Processing Engine definitions, giving you 52 Data Processing Engine definitions that optimize the execution of these RBL rules for faster processing.

The equivalent standard feature is called Financial Summary Rollup and is available in your org without installing the Financial Services Cloud managed package. The Financial Summary Rollup feature includes 8 out-of-the-box Data Processing Engine definitions that aggregate financial information from Financial Account and related standard objects.

If you’re transitioning from Rollup By Lookup in the Financial Services Cloud managed package to the standard Financial Summary Rollup feature, review these Data Processing Engine definition mappings between managed package and standard definitions. Doing this is important to maintain the same summary rollup objectives as the managed package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Data Processing Engine Definition Mapping">
        <caption>Data Processing Engine Definition Mapping</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66487e90">RBL
              Rules in Financial Services Cloud Managed Package</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66487e93">Standard Data Processing Engine Definitions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66487e96">Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFinAcctsClientHeldJointOwner</td>

            <td data-label="Standard Data Processing Engine Definitions" class="slds-cell-wrap" rowspan="22" style="vertical-align:top;" headers="d66487e93 ">Client Financial Account Summary</td>

            <td data-label="Type" class="slds-cell-wrap" rowspan="22" style="vertical-align:top;" headers="d66487e96 ">Client</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFinAcctsClientHeldPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForFinAcctsClientHeldJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForFinAcctsClientHeldPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLforAUMClientJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLforAUMClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARforAUMClientJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARforAUMClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForBankingClientJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForBankingClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForTotalBankDepositsJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForTotalBankDepositsPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForFinAcctsClientJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForFinAcctsClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFinAcctsClientJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFinAcctsClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForInvestmentsClientJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForInvestmentsClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForInvestmentsClientJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForInvestmentsClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForTotalOutstandingCreditJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForTotalOutstandingCreditPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFinAcctsHHHeld</td>

            <td data-label="Standard Data Processing Engine Definitions" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d66487e93 ">Household Financial Account Summary</td>

            <td data-label="Type" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d66487e96 ">Household</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLforAUMHH</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForBankingHH</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFinAcctsHHTotal</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForInvestmentsHH</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForTotalOutstandingCreditBankerHH</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForLiabilitiesClientJointOwner</td>

            <td data-label="Standard Data Processing Engine Definitions" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d66487e93 ">Client Asset and Liability Summary</td>

            <td data-label="Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d66487e96 ">Client</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForLiabilitiesClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForNonfinAssetsClientJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForNonfinAssetsClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForLiabilitiesHH</td>

            <td data-label="Standard Data Processing Engine Definitions" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d66487e93 ">Household Asset and Liability Summary</td>

            <td data-label="Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d66487e96 ">Household</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForNonfinAssetsHH</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForLastTransactionDateJointOwner</td>

            <td data-label="Standard Data Processing Engine Definitions" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d66487e93 ">Client Financial Account Additional Summary</td>

            <td data-label="Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d66487e96 ">Client</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForLastTransactionDatePrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForTotalNumberOfAccountsJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForTotalNumberOfAccountsPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForLastTransactionDateHH</td>

            <td data-label="Standard Data Processing Engine Definitions" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d66487e93 ">Household Financial Account Additional Summary</td>

            <td data-label="Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d66487e96 ">Household</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForTotalNumberOfAccountsBankerHH</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForInsurancePremium</td>

            <td data-label="Standard Data Processing Engine Definitions" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d66487e93 ">Client Insurance Policy Summary</td>

            <td data-label="Type" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d66487e96 ">Client</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForInsuranceClientJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForFARForInsuranceClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForInsuranceClientJointOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForInsuranceClientPrimaryOwner</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForInsurancePremiumHH</td>

            <td data-label="Standard Data Processing Engine Definitions" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d66487e93 ">Household Insurance And Claim Summary</td>

            <td data-label="Type" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d66487e96 ">Household</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForInsuranceHH</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForClaimPaidHH</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForGWPHH</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForTotalNumberClaimHH</td>

          </tr>
          <tr class="">
            <td data-label="RBL Rules in Financial Services Cloud Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d66487e90 ">RBLForTotalNumberPoliciesHH</td>

          </tr>
        </tbody>
      </table>