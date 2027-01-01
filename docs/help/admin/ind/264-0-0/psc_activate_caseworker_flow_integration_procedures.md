---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 846b301c8806a5ca6a1743282817bfcf1c10b5ff6b416eb83b9ea9e754787f8b
title: Activate the Integration Procedures for the Benefit Application Review Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_activate_caseworker_flow_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_activate_caseworker_flow_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47ebaab8713e8901b6aa7c96b6a5064a30686d5583014aed04aec9206bf48ef3
description: Activate the Integration Procedures that the benefit application review flow uses to add, fetch, or update information.
products:
  - Public Sector
release: "264"
---
# Activate the Integration Procedures for the Benefit Application Review Guided Flow

Activate the Integration Procedures that the benefit application review flow uses to add, fetch, or update information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60562e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60562e63 ">To activate Integration Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60562e63 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Expand **BenefitManagement/ProcessHouseholdIncome**, and then select **ProcessHouseholdIncome**.
3. In the Structure panel, select **Procedure Configuration**.
4. Click **Activate Version**.
5. Repeat the steps to activate these Integration Procedures. If you customized them, make sure that you activate the correct version.
    - BenefitManagement/CreateSerializedRecordList - CreateSerializedRecordList
    - BenefitManagement/CreatePartyExpenses - CreatePartyExpenses
    - BenefitManagement/UpsertRecordsForIndividualApplication - UpsertRecordsForIndividualApplication
    - BenefitManagement/FetchPartyExpenses - FetchPartyExpenses
    - BenefitManagement/DetermineEligibleBenefitAmount - Determine Eligible Benefit Amount
    - BenefitManagement/CreateHousehold - CreateHousehold
    - ChangeOfCircumstances/DetermineEligibleBenefitAmount - Determine Eligible Benefit Amount
    - ChangeOfCircumstances/UpsertRecordsForCoC - UpsertRecordsForCoC
    - BenefitManagement/FetchCurrentBenefits - FetchCurrentBenefits
    - ChangeOfCircumstances/FindEligibleBenefitAmount - Find Eligible Entitlement Amount
    - ChangeOfCircumstances/DetermineNewEntitledAmount - Determine New Entitled Amount
    - ChangeOfCircumstances/FetchCurrentBenefitAssignments - FetchCurrentBenefitAssignments
    - ChangeOfCircumstances/PSSCreateBenefitAssignmentAdjustment - PSSCreateBenefitAssignmentAdjustment
    - BenefitManagement/FetchApplicationSummaryInformation - FetchApplicationSummaryInformation
    - BenefitManagement/ApplictionSummaryCaseWorkerGuidedFlow - ApplictionSummaryCaseWorkerGuidedFlow
    - Recertification/FetchCurrentBenefitAssignments - FetchCurrentBenefitAssignments
    - Recertification/FindEligibleEntitlementAmount - Find Eligible Entitlement Amount Recertification