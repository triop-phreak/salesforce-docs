---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4872818e6939cceefe9940a517a254de95d9d99a1d668932d02dba821473a643
title: Understand the Reverification Request Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_reverification_flows_data_processing_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_reverification_flows_data_processing_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c214e22a815857be27c7fff9871a95dca4b8bd587fe96d4c48191b312e9f4f5f
description: Pharmacy Benefits Reverification uses two flows and one data processing engine to generate a new copy of Care Benefits Verify Request records.
products:
  - Life Sciences
release: "264"
---
# Understand the Reverification Request Generation

Pharmacy Benefits Reverification uses two flows and one data processing engine to generate a new copy of Care Benefits Verify Request records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud or Life Sciences Cloud license. It's also available with these add-on licenses: Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, Einstein GPT Trust, Genie Data Platform Starter, and Einstein GPT Prompt Builder.</td></tr></tbody></table>

Before your program leads can use the Initiate Benefit Reverification flow in your org, you must clone the existing Data Processing Engine definition and activate it. The flow uses the cloned definition to copy Care Benefit Verify Request records for benefits reverification. To clone the existing flows, refer [Clone and Activate the Care Benefit Verify Requests Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_reverification_clone_data_processing_engine.htm&release=264.0.0&type=5 "Before your program leads can use the Initiate Benefit Reverification flow in your org, you must create a clone of the existing Data Processing Engine definition and activate it. The flow uses the cloned definition to copy care benefit verify request records for benefits reverification.") and [Clone, Activate, and Configure Benefit Reverification Flows](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_reverification_activate_the_flow.htm&release=264.0.0&type=5 "Pharmacy Benefits Reverification uses various flows to automate your tasks. Clone and activate the default flows. To send assessments to patients and payors, update the Experience Cloud site URL in the Reverify Benefits orchestrator flow.").

Here’s an overview of how your cloned Data Processing Engine definition and the flows work together.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96223e84">Step</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96223e87">Outcome</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d96223e84 ">A program lead runs the Initiate Benefit Reverification flow.</td>

          <td data-label="Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d96223e87 ">The flow initiates a benefit reverification request based on data provided by the
            flow user. The user enters the date range and status of the Care Benefit Verify
            Requests to reverify.</td>

        </tr>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d96223e84 ">The Initiate Benefit Reverification flow triggers the Care Benefit Verify
            Requests Data Processing Engine definition.</td>

          <td data-label="Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d96223e87 ">
            <p>The definition identifies existing care benefit verify request records within the
              date range and with the status specified by the Initiate Benefit Reverification flow
              user. The definition creates a copy of a care benefit verify request if the record
              isn’t referenced as a parent request in any other record.</p>
            <p style="margin-bottom:0;">The definition assigns a Copy status to the new record. The Copy status triggers
              the Copy Care Benefit Verify Request Fields flow.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d96223e84 ">Records copied by the Data Processing Engine definition trigger the Copy Care
            Benefit Verify Request Fields flow.</td>

          <td data-label="Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d96223e87 ">
            <p>The flow verifies that the care benefit verify requests to copy have a status of
              Copy, have a Related Care Benefit Verify Request value, and have no Authorized
              Prescription, Original Prescription, or Coverage Benefit values. For each record that
              meets these conditions, the flow creates copies of the original record’s medication
              requests, coverage benefit, coverage benefit items, and coverage benefit item limits.
              It then populates the Authorized Prescription, Original Prescription, and Coverage
              Benefit fields in the copied record.</p><a name="lsc_pharmacy_benefits_reverification_flows_data_processing_engine__ul_id5_5y4_jgc"><!-- --></a>
            <ul id="lsc_pharmacy_benefits_reverification_flows_data_processing_engine__ul_id5_5y4_jgc">
              <li>If the flow succeeds, it updates the status of the new care benefit verify
                request records to Pending.</li>

              <li>If the flow fails, for example because of a network connection issue, it updates
                the status of the new care benefit verify request records to Error. The error
                status indicates that the copy process is incomplete because the flow didn’t
                create any records or update the Authorized Prescription, Original Prescription,
                and Coverage Benefit fields in the copied record.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d96223e84 ">A program lead passes copied care benefit verify request records along to patient
            services reps for processing. If any records don't get copied, the program lead
            manually triggers the Copy Care Benefit Verify Request Fields flow for those
            records.</td>

          <td data-label="Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d96223e87 ">
            <p>Program leads can share a list view of the pending care benefit verify request
              records with patient services reps, or they can assign pending requests directly to
              patient services reps. To reverify the benefits, patient services reps access the
              shared list or the pending records assigned to them. Patient services reps can
              update the pharmacy benefits coverage details for each of these records.</p>
            <p style="margin-bottom:0;">To trigger the copy flow manually for care benefit verify request records with a
              status of Error, change the status from Error to Copy.</p>
          </td>

        </tr>
      </tbody>
    </table>