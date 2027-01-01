---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 425678dcc3dcecf667ce843e4c9899b6cb7eb19fa15e48a248eb4017ffbbbb36
title: Explore Various Scenarios in Reverification Automation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_reverification_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_reverification_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f722d9dd954bb392a1e17f6d3dbe572aaffa2fef6b516a986b3774ff7f42671
description: Discover the various scenarios that can occur within each step of the orchestrator, along with next step.
products:
  - Life Sciences
release: "264"
---
# Explore Various Scenarios in Reverification Automation

Discover the various scenarios that can occur within each step of the orchestrator, along with next step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud or Life Sciences Cloud license. It's also available with these add-on licenses: Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, Einstein GPT Trust, Genie Data Platform Starter, and Einstein GPT Prompt Builder.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d235643e70">Stage Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d235643e73">Step Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d235643e76">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d235643e79">Next Step</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage Name" class="slds-cell-wrap" rowspan="5" style="text-align:left;vertical-align:top;" headers="d235643e70 ">Update Patient Personal and Healthcare Details</td>

            <td data-label="Step Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e73 ">Send Email</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">If you don't send an email by using Agentforce within the time frame set by your
              Salesforce admin, the send email action is timed out.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">Reach out to the patient to get their latest personal and healthcare details, and
              manually reverify their benefits.</td>

          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e73 ">Wait for Patient Response</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">If the patient doesn’t respond to the assessment within the time frame set by your
              admin, the wait for patient response action is timed out. </td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">Reach out to the patient to get their latest personal and healthcare details, and
              manually reverify their benefits.</td>

          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d235643e73 ">Update Patient Details</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">If you don't update the patient details by using Agentforce within the time frame set
              by your admin, the update patient details action is timed out.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">Update the patient's latest personal and healthcare details based on the responses
              received.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When there’s no change in patient details and the Update Details button isn’t
              available in Agentforce.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">Depending on your business use case, either update the care benefit verify request
              status to Completed, or manually reverify benefits.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When the patient’s insurance details are changed and the Update Details button isn’t
              available in Agentforce.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">Create a new verification request based on the latest details received in the
              patient's responses.</td>

          </tr>
          <tr class="">
            <td data-label="Stage Name" class="slds-cell-wrap" rowspan="9" style="text-align:left;vertical-align:top;" headers="d235643e70 ">Process Electronic Verification Request</td>

            <td data-label="Step Name" class="slds-cell-wrap" rowspan="6" style="text-align:left;vertical-align:top;" headers="d235643e73 ">Initiate Electronic Benefits Verification Request</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">If the automation fails while connecting with the clearing house.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">The care benefit verify request status is updated to Error, and the automation
              proceeds with the manual verification process.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When the clearing house doesn't respond within the time frame set by your admin, the
              initiate electronic benefits verification request action is timed out. </td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">The care benefit verify request status is updated to Timed Out, and the automation
              proceeds with the manual verification process.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When the clearing house can't process the request and rejects it.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">The care benefit verify request status is updated to Rejected, and the automation
              proceeds with the manual verification process.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When MuleSoft can't process the response from the clearing house.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">The care benefit verify request status is updated to Error, and the automation
              proceeds with the manual verification process.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When MuleSoft can't send the request to the clearing house because of the invalid
              credentials or request.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">The care benefit verify request status is updated to Error. Fix the errors and retry
              the electronic verification.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When MuleSoft can't send the request to the clearing house within the time frame set
              by your admin. This can happen due to invalid credentials or requests.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">The care benefit verify request status is updated to Error. Create a new verification
              request based on the latest details received in the patient's response.</td>

          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d235643e73 ">Validate Essential Benefits</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">If the essential benefits are missing from the payor's response.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">The care benefit verify request status is updated to Partial, and the automation
              proceeds with the manual verification process.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When there’s an error while validating essential benefits.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">The care benefit verify request status is updated to Verified. Validate essential
              benefits in the payor response, and share the patient’s benefits summary with the Healthcare
              Professional (HCP).</td>

          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e73 ">Send Email to Healthcare Professional</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When there’s an error in sending the benefits summary email to HCP.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">Share the patient’s benefits summary with the HCP.</td>

          </tr>
          <tr class="">
            <td data-label="Stage Name" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d235643e70 ">Process Manual Verification Request</td>

            <td data-label="Step Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e73 ">Send Email to Payor</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When there’s an error in sending an email with a secure assessment URL to the payor to
              confirm the patient’s latest benefits details.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">Connect with the payor to get the latest benefits details, and share the patient’s
              benefits summary with the HCP.</td>

          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d235643e73 ">Validate Essential Benefits</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">If the essential benefits are missing from the payor's response.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">The care benefit verify request status is updated to Partial. Connect with the payor
              to get the latest benefits details, and share the patient’s benefits summary with the
              HCP.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When there’s an error while validating essential benefits.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">Validate essential benefits in the payor response, and share the patient’s benefits
              summary with the HCP.</td>

          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e73 ">Send Email to Healthcare Professional</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e76 ">When there’s an error in sending the benefits summary email to HCP.</td>

            <td data-label="Next Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d235643e79 ">Share the patient’s benefits summary with the HCP.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Electronic Verification Scenarios](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_electronic_verification_scenarios.htm&language=en_US)
- [Use Agentforce for Pharmacy Benefits Reverification](https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_use_pharmacy_benefits_reverification_using_agentforce.htm&language=en_US)
- [Agentforce for Pharmacy Benefits Reverification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce.htm&language=en_US)
- [Automate Complex Processes with Orchestrations](https://help.salesforce.com/s/articleView?id=platform.orchestrator_flow_orchestrator.htm&language=en_US)