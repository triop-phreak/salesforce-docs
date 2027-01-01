---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 481b2acfdf69618a376318635433eed5492bb6a4fe757979344a5bc9795b4788
title: Integrated Application Guided Flow Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_bm_integrated_application_guided_flow_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_bm_integrated_application_guided_flow_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79b503bc48534a2aec78e8913beab36b883502bd6ef83ae26704fc7ac7276901
description: Public Sector includes these Omnistudio components for the Integrated Application guided flow. You can create and use custom Omnistudio components to capture additional applicant information.
products:
  - Public Sector
release: "264"
---
# Integrated Application Guided Flow Components

Public Sector includes these Omnistudio components for the Integrated Application guided flow. You can create and use custom Omnistudio components to capture additional applicant information.

## Omniscripts

The primary Omniscripts that drive the applicant intake experience, detailed in execution order. Each entry outlines the steps executed, integration procedures invoked, and the data flow moving through the script.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e44">OmniScript</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e46">Developer name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e48">What it does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e50">APIs</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e52">Uses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e44 ">
              <p style="margin-bottom:0;">Household Application</p>
            </td>
            <td data-label="Developer name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e46 ">
              <p style="margin-bottom:0;">IntegratedEligibility/PersonalInformation</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e48 ">
              <p style="margin-bottom:0;">Collects Household information from the applicant.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e50 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e52 ">
              <p style="margin-bottom:0;">17 IPs, 1 DMs</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e44 ">
              <p style="margin-bottom:0;">LIHEAP</p>
            </td>
            <td data-label="Developer name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e46 ">
              <p style="margin-bottom:0;">IntegratedEligibility/LIHEAP</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e48 ">
              <p style="margin-bottom:0;">Captures Low Income Home Energy Assistance Program (LIHEAP) intake details - the household energy
                expense amount and supporting proof documents.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e50 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e52 ">
              <p style="margin-bottom:0;">3 IPs, 2 DMs</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e44 ">
              <p style="margin-bottom:0;">SNAP</p>
            </td>
            <td data-label="Developer name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e46 ">
              <p style="margin-bottom:0;">IntegratedEligibility/SNAP</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e48 ">
              <p style="margin-bottom:0;">Collects household and food preparation details for Supplemental Nutrition Assistance Program
                (SNAP) benefit eligibility.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e50 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e52 ">
              <p style="margin-bottom:0;">2 IPs, 2 DMs</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e44 ">
              <p style="margin-bottom:0;">Evaluate Benefits Eligibility</p>
            </td>
            <td data-label="Developer name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e46 ">
              <p style="margin-bottom:0;">IntegratedEligibility/EvaluateBenefitsEligibility</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e48 ">
              <p style="margin-bottom:0;">Determine benefit eligibility dynamically based on the individual's profile data.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e50 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e52 ">
              <p style="margin-bottom:0;">4 IPs</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e44 ">
              <p style="margin-bottom:0;">Applicant Acknowledgement and Details Submission</p>
            </td>
            <td data-label="Developer name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e46 ">
              <p style="margin-bottom:0;">IntegratedEligibility/AcknowledgementAndSubmission</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e48 ">
              <p style="margin-bottom:0;">Applicant Acknowledges and submits the household information.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e50 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e52 ">
              <p style="margin-bottom:0;">2 IPs, 1 DMs</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e44 ">
              <p style="margin-bottom:0;">Household Member</p>
            </td>
            <td data-label="Developer name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e46 ">
              <p style="margin-bottom:0;">IntegratedEligibility/HouseholdMember</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e48 ">
              <p style="margin-bottom:0;">Captures the details of a single household member.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e50 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e52 ">
              <p style="margin-bottom:0;">capture only</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e44 ">
              <p style="margin-bottom:0;">Household Member Income</p>
            </td>
            <td data-label="Developer name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e46 ">
              <p style="margin-bottom:0;">IntegratedEligibility/HouseholdMemberIncome</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e48 ">
              <p style="margin-bottom:0;">Captures the income details of a single household member.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e50 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e52 ">
              <p style="margin-bottom:0;">capture only</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e44 ">
              <p style="margin-bottom:0;">Household Member Expense</p>
            </td>
            <td data-label="Developer name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e46 ">
              <p style="margin-bottom:0;">IntegratedEligibility/HouseholdMemberExpense</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e48 ">
              <p style="margin-bottom:0;">Captures the expense details of a single household member.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e50 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e52 ">
              <p style="margin-bottom:0;">capture only</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e44 ">
              <p style="margin-bottom:0;">Household Member Asset</p>
            </td>
            <td data-label="Developer name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e46 ">
              <p style="margin-bottom:0;">IntegratedEligibility/HouseholdMemberAsset</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e48 ">
              <p style="margin-bottom:0;">Captures the asset details of a single household member.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e50 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e52 ">
              <p style="margin-bottom:0;">capture only</p>
            </td>
          </tr>
        </tbody>
      </table>

## APIs

Three server endpoints back the Omniscripts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e234">API</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e236">Endpoint</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e238">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="API" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e234 ">
              <p style="margin-bottom:0;">/<a href="https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/connect_resources_integrated_application_eligible_benefits.htm" target="_blank">eligible-benefits</a></p>
            </td>
            <td data-label="Endpoint" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e236 ">
              <p style="margin-bottom:0;">/connect/integrated-application/eligible-benefits</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e238 ">
              <p style="margin-bottom:0;">Returns available benefits along with eligibility evaluation outcomes.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="API" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e234 ">
              <p style="margin-bottom:0;">/<a href="https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/connect_resources_integrated_application_benefit_amount_calculations.htm" target="_blank">calculate-amount</a></p>
            </td>
            <td data-label="Endpoint" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e236 ">
              <p style="margin-bottom:0;">/connect/integrated-application/benefit-amount-calculations</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e238 ">
              <p style="margin-bottom:0;">Returns benefit amounts computed by the expression set for the selected benefits.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="API" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e234 ">
              <p style="margin-bottom:0;">/<a href="https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/connect_resources_integrated_application_data.htm" target="_blank">application-data</a></p>
            </td>
            <td data-label="Endpoint" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e236 ">
              <p style="margin-bottom:0;">/connect/integrated-application/application-data</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e238 ">
              <p style="margin-bottom:0;">Creates, updates, or deletes application data records via the Context Definition-driven persistence strategy.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Integration Procedures

Each Integration Procedure called from the Omniscripts above, detailing internal action steps and data payloads transferred between systems.

Load / Prefill — Read existing/saved data and pre-fill the intake forms.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e311">Integration Procedure</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e313">What it does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e315">APIs</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e311 ">
              <p>ExtractApplicantNames</p>
              <p style="margin-bottom:0;">IntegratedEligibility_ExtractApplicantNames_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e313 ">
              <p style="margin-bottom:0;">Extracts the list of applicant names from the saved application data.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e315 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e311 ">
              <p>ExtractSavedApplicationData</p>
              <p style="margin-bottom:0;">IntegratedEligibility_ExtractApplicationData_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e313 ">
              <p style="margin-bottom:0;">Extracts saved application data from the context service for the given application form.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e315 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e311 ">
              <p>Get Applicant Information Section Using IFS Id</p>
              <p style="margin-bottom:0;">IntegratedEligibility_GetApplicantInformationSectionUsingIFSId_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e313 ">
              <p style="margin-bottom:0;">Fetches the relevant Applicant Information Section Stored in the Preliminary Application Reference object using the given Intake form section id.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e315 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e311 ">
              <p>Get Head of Household Section From Current User Context</p>
              <p style="margin-bottom:0;">IntegratedEligibility_GetHeadOfHouseholdSection_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e313 ">
              <p style="margin-bottom:0;">Fetches the Head of household details from the logged in user context</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e315 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e311 ">
              <p>Get Household Member Section From Current User Context</p>
              <p style="margin-bottom:0;">IntegratedEligibility_GetHouseholdMemberSection_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e313 ">
              <p style="margin-bottom:0;">Fetches the Household Members details from the logged in user context</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e315 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e311 ">
              <p>Get Household Members Expense Section</p>
              <p style="margin-bottom:0;">IntegratedEligibility_GetHouseholdMembersExpenseSection_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e313 ">
              <p style="margin-bottom:0;">Fetches the Household Members Expense details from the logged in user context</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e315 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e311 ">
              <p>Get Household Members Income Section</p>
              <p style="margin-bottom:0;">IntegratedEligibility_GetHouseholdMembersIncomeSection_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e313 ">
              <p style="margin-bottom:0;">Fetches the Household Members Income details from the logged in user context</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e315 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e311 ">
              <p>Get Income Expense And Asset For Household Member</p>
              <p style="margin-bottom:0;">IntegratedEligibility_GetIncomeExpenseAndAssetForHouseholdMember_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e313 ">
              <p style="margin-bottom:0;">Transform and Return List of Incomes, Expenses and Assets for a given Household Member</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e315 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e311 ">
              <p>GetHouseholdMembersAssetSection</p>
              <p style="margin-bottom:0;">IntegratedEligibility_GetHouseholdMembersAssetSection_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e313 ">
              <p style="margin-bottom:0;">Fetches the Household Members Asset details from the logged in user context</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e315 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e311 ">
              <p>Transform Applicant Information To Context Definition</p>
              <p style="margin-bottom:0;">IntegratedEligibility_TransformApplicantInformationToContextDefinition_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e313 ">
              <p style="margin-bottom:0;">Transform Applicant Information Stored on Preliminary Application Reference as per the Household context definition structure</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e315 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
        </tbody>
      </table>

Map / Transform — Reshape applicant data into the household member model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e469">Integration Procedure</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e471">What it does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e473">APIs</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e469 ">
              <p>Map Applicant Asset To Member Asset</p>
              <p style="margin-bottom:0;">IntegratedEligibility_MapApplicantAssetToMemberAsset_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e471 ">
              <p style="margin-bottom:0;">Transforms applicant asset information into household member asset information.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e473 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e469 ">
              <p>Map Applicant Expense To Member Expense</p>
              <p style="margin-bottom:0;">IntegratedEligibility_MapApplicantExpenseToMemberExpense_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e471 ">
              <p style="margin-bottom:0;">Transforms applicant expense information into household member expense information.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e473 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e469 ">
              <p>Map Primary Applicant To Household Members</p>
              <p style="margin-bottom:0;">IntegratedEligibility_MapPrimaryApplicantToHouseholdMembers_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e471 ">
              <p style="margin-bottom:0;">Transform primary applicant information to head of household information.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e473 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e469 ">
              <p>MapApplicantsIncomeToMembersIncome</p>
              <p style="margin-bottom:0;">IntegratedEligibility_MapApplicantsIncomeToMembersIncome_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e471 ">
              <p style="margin-bottom:0;">Transform applicants income information to members income information.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e473 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e469 ">
              <p>MapApplicantsToHouseholdMembers</p>
              <p style="margin-bottom:0;">IntegratedEligibility_MapApplicantsToHouseholdMembers_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e471 ">
              <p style="margin-bottom:0;">Transform applicants information to members information.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e473 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
        </tbody>
      </table>

Save — Persist captured section data back to the application.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e560">Integration Procedure</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e562">What it does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e564">APIs</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e560 ">
              <p>IESaveSNAPDetail</p>
              <p style="margin-bottom:0;">IntegratedEligibility_SaveSNAPDetail_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e562 ">
              <p style="margin-bottom:0;">Saves the SNAP-specific applicant responses to the application.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e564 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e560 ">
              <p>IESaveSignatureDetails</p>
              <p style="margin-bottom:0;">IntegratedEligibility_SaveSignatureDetail_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e562 ">
              <p style="margin-bottom:0;">Saves the applicant's captured signature to the application.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e564 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e560 ">
              <p>Save Head Of Household Details</p>
              <p style="margin-bottom:0;">IntegratedEligibility_SaveHeadOfHouseholdDetails_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e562 ">
              <p style="margin-bottom:0;">Save head of household information along with address.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e564 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e560 ">
              <p>Save Household Income Details</p>
              <p style="margin-bottom:0;">IntegratedEligibility_SaveHouseholdIncomeDetails_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e562 ">
              <p style="margin-bottom:0;">Save household members income information.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e564 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e560 ">
              <p>Save Household Member Asset Details</p>
              <p style="margin-bottom:0;">IntegratedEligibility_SaveHouseholdMemberAssetDetails_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e562 ">
              <p style="margin-bottom:0;">Saves household member asset information.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e564 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e560 ">
              <p>Save Household Member Expense Details</p>
              <p style="margin-bottom:0;">IntegratedEligibility_SaveHouseholdMemberExpenseDetails_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e562 ">
              <p style="margin-bottom:0;">Saves household member expense information.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e564 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e560 ">
              <p>Save Household Members Details</p>
              <p style="margin-bottom:0;">IntegratedEligibility_SaveHouseholdMembersDetails_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e562 ">
              <p style="margin-bottom:0;">Save household members details.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e564 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e560 ">
              <p>Save LiHeap Section Details</p>
              <p style="margin-bottom:0;">IntegratedEligibility_SaveLiHeapSectionDetails_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e562 ">
              <p style="margin-bottom:0;">Saves LIHEAP-specific applicant responses</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e564 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
        </tbody>
      </table>

Eligibility and Benefits — Compute eligibility, benefit diffs, and amounts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e691">Integration Procedure</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e693">What it does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e695">APIs</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e691 ">
              <p>Apply Benefit Changes</p>
              <p style="margin-bottom:0;">IntegratedEligibility_ApplyBenefitChanges_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e693 ">
              <p style="margin-bottom:0;">Applies benefit selection changes computed by EvaluateBenefitChanges.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e695 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e691 ">
              <p>Confirm Reload Gate</p>
              <p style="margin-bottom:0;">IntegratedEligibility_ConfirmReloadGate_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e693 ">
              <p style="margin-bottom:0;">Dataless gate. Returns an error message only when an existing benefit selection was changed.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e695 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e691 ">
              <p>Evaluate Benefit Changes</p>
              <p style="margin-bottom:0;">IntegratedEligibility_EvaluateBenefitChanges_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e693 ">
              <p style="margin-bottom:0;">Read-only. Computes the diff between the current benefit selection and previously saved benefits.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e695 ">
              <p style="margin-bottom:0;">/application-data</p>
            </td>
          </tr>
        </tbody>
      </table>

Submit & Action Plans — Finalize, submit, and manage acknowledgement action plans.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e757">Integration Procedure</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e759">What it does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e761">APIs</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e757 ">
              <p>Create Acknowledgement Action Plan</p>
              <p style="margin-bottom:0;">IntegratedEligibility_CreateAcknowledgementActionPlan_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e759 ">
              <p style="margin-bottom:0;">Creates or deletes the acknowledgement Action Plan based on remaining Benefit
                ApplicationFormRelation and Acknowledgement Action Plan existence.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e761 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e757 ">
              <p>Submit Application Form</p>
              <p style="margin-bottom:0;">IntegratedEligibility_SubmitApplicationForm_Procedure_1</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e759 ">
              <p style="margin-bottom:0;">Updates the linked Intake Form Section statuses and the Application Form status to Submitted.</p>
            </td>
            <td data-label="APIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e761 ">
              <p style="margin-bottom:0;">—</p>
            </td>
          </tr>
        </tbody>
      </table>

## Data Mappers

41 DataRaptors, grouped by whether they read, transform, or write data.

Read — Fetch records from Salesforce objects. (18)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e818">Data Mapper</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e820">Object(s)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e822">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEFetchActionPlanDisplayOrders</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">ActionPlan</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Reads ActionPlan.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEFetchActionPlanTemplate</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">ActionPlanTemplateAssignment, ActionPlanTemplateVersion</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Reads ActionPlanTemplateAssignment, ActionPlanTemplateVersion.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEFetchActionPlansByAFIdAndAPTVersionId</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">ActionPlan, ActionPlanItem</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Reads ActionPlan, ActionPlanItem.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEFetchApplicationForm</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">ApplicationForm, IntakeFormSection</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Reads ApplicationForm, IntakeFormSection.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEFetchApplicationFormDetails</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">ApplicationForm, IntakeFormSection</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches the preliminary application reference object using the intake form section record ID.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEFetchBenefitApplicationFormRelations</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">ApplicationFormRelation</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Reads ApplicationFormRelation.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEFetchBenefitDetails</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">Benefit</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches benefit details for a given benefit ID.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEFetchPreliminaryApplicationReferenceDetails</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">PreliminaryApplicationRef</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches Preliminary Application Reference Record details</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEFetchRelatedIntakeFormSections</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">IntakeFormSection</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches all Intake Form Sections for the Application form associated with the given Intake Form Section.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEGetActionPlanTemplateVersion</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">ActionPlanTemplateVersion</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Processes ActionPlanTemplateVersion.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEGetAllHouseholdMemberAccountDetails</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">Account, AccountContactRelation</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches Account Ids of all the Household members using Business Account Id</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEGetHeadOfHouseholdDetailsFromCurrentContext</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">Account, AccountContactRelation, PartyRelationshipGroup, User</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches Head of Household Account Information using Current User Context</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEGetHeadOfHouseholdSection</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">Account, AccountContactRelation, PartyProfile, PartyProfileAddress</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches Head of Household Section Information</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEGetHouseholdMemberAccountDetails</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">Account, AccountContactRelation</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches Account Ids of Household members using Business Account Id</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEGetHouseholdMemberAssetDetails</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">Applicant, PartyFinancialAsset, PartyProfile</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches Household Members Asset Information</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEGetHouseholdMemberExpenseDetails</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">Applicant, PartyExpense, PartyProfile</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches Household Members Expense Information</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEGetHouseholdMemberIncomeDetails</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">Applicant, PartyIncome, PartyProfile</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches Household Members Income Information</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e818 ">
              <p style="margin-bottom:0;">IEGetHouseholdMemberSection</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e820 ">
              <p style="margin-bottom:0;">Account, AccountContactRelation, PartyProfile</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e822 ">
              <p style="margin-bottom:0;">Fetches Household Members Section Information</p>
            </td>
          </tr>
        </tbody>
      </table>

Transform — Reshape / map JSON between structures. (20)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e1046">Data Mapper</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e1048">Object(s)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e1050">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IEExtractApplicantList</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Extracts applicant names from the party profile and converts them into a list containing the name, ID, and food preparation status.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IEExtractApplicantNames</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transforms records.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IEMapApplicantExpenseToMemberExpense</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Maps applicant expense information to member expense format for display.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IEMapApplicantsAssetToMembersAsset</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Maps the primary applicant asset from the benefit enrollment to the member asset format for display.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IEMapApplicantsIncomeToMembers</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Maps the primary applicant from the benefit enrollment to member format for display.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IEMapOtherApplicantsToMembers</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Maps the primary applicant from the benefit enrollment to member format for display.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IEMapPrimaryApplicantExpenseToEnergyBill</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Filters the Household Member Expense array by Primary Applicant ID and Energy Bill expense type.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IEMapPrimaryApplicantToMember</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Maps the primary applicant from the benefit enrollment to member format for display.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformAndAppendIncomeExpenseAndAssetToHouseholdMember</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transform Household Member Information to contain Incomes, Expenses and Assets</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformAssetInfoForContextDefinition</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transform Applicant Asset Information Stored on Preliminary Application Reference as per the Household context definition structure</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformExpenseInfoForContextDefinition</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transform Applicant Expense Information Stored on Preliminary Application Reference as per the Household context definition structure</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformHeadOfHouseholdForContextDefinition</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transform Head of Household Applicant Information Stored on Preliminary Application Reference as per the Household context definition structure</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformHeadOfHouseholdToApplicant</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transforms the household information to the applicant context.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformHouseholdMembersForContextDefinition</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transform Applicant Household Member Information Stored on Preliminary Application Reference as per the Household context definition structure</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformIncomeInfoForContextDefinition</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transform Applicant Income Information Stored on Preliminary Application Reference as per the Household context definition structure</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformIntakeFormSectionRecords</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transform the Intake Form Section Records to the List</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformListToApplicants</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transforms the Omniscript JSON to extract the applicant ID and food preparation status.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformSingleAssetToApplicantAsset</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transforms records.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformSingleExpenseToApplicantExpense</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transforms records.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1046 ">
              <p style="margin-bottom:0;">IETransformSingleIncomeToApplicantIncome</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1048 ">
              <p style="margin-bottom:0;">—</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1050 ">
              <p style="margin-bottom:0;">Transforms records.</p>
            </td>
          </tr>
        </tbody>
      </table>

Write — Create or update Salesforce records. (3)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e1295">Data Mapper</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e1297">Object(s)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e1299">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1295 ">
              <p style="margin-bottom:0;">IECreateActionPlan</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1297 ">
              <p style="margin-bottom:0;">ActionPlan</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1299 ">
              <p style="margin-bottom:0;">Writes ActionPlan.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1295 ">
              <p style="margin-bottom:0;">IEUpdateIntakeFormSectionStatus</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1297 ">
              <p style="margin-bottom:0;">IntakeFormSection</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1299 ">
              <p style="margin-bottom:0;">Updates the Submitted Status of the Intake Form Section</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1295 ">
              <p style="margin-bottom:0;">IEUpsertApplicationFormRecord</p>
            </td>
            <td data-label="Object(s)" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1297 ">
              <p style="margin-bottom:0;">ApplicationForm</p>
            </td>
            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1299 ">
              <p style="margin-bottom:0;">Upsert Application Form Record details.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Expression Sets

The eligibility rule sets, one per program, backed by decision tables.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e1360">Expression Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e1362">Program</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8766e1364">Decision Tables</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Expression Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1360 ">
              <p style="margin-bottom:0;">LIHEAP_Eligibility_Determination</p>
            </td>
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1362 ">
              <p style="margin-bottom:0;">LIHEAP</p>
            </td>
            <td data-label="Decision Tables" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1364 ">
              <p style="margin-bottom:0;">LIHEAP_Eligibility_Amount_Standards, LIHEAP_Program_Standards</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Expression Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1360 ">
              <p style="margin-bottom:0;">SNAP_Eligibility_Determination</p>
            </td>
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1362 ">
              <p style="margin-bottom:0;">SNAP</p>
            </td>
            <td data-label="Decision Tables" class="slds-cell-wrap" style="vertical-align:top;" headers="d8766e1364 ">
              <p style="margin-bottom:0;">SNAP_Program_Standards</p>
            </td>
          </tr>
        </tbody>
      </table>