---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c33abb3642a519a1d506a98caeb5f12c383ad70dbde369803f2db1806a570538
title: Understanding Pharmacy Benefits Reverification Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_reverification_understanding_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_reverification_understanding_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e54442969de8b2f713e78806f00110981d86852db0e5b34e5e9db8bebae7a918
description: Automate various tasks in Pharmacy Benefits Reverification using pre-built flows. Customize these flows to run patient support programs according to your requirements.
products:
  - Life Sciences
release: "264"
---
# Understanding Pharmacy Benefits Reverification Flows

Automate various tasks in Pharmacy Benefits Reverification using pre-built flows. Customize these flows to run patient support programs according to your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud or Life Sciences Cloud license. It's also available with these add-on licenses: Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, Einstein GPT Trust, Genie Data Platform Starter, and Einstein GPT Prompt Builder.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Flows in Pharmacy Benefits Reverification">
        <caption>Flows in Pharmacy Benefits Reverification</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226826e69">Flow</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226826e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Initiate Benefit Reverification</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">Initiates a benefit reverification request based on data provided by the flow
              user.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Copy Care Benefit Verify Request Fields</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">Copies the authorized prescription, original prescription, and coverage benefit from a
              source care benefit verify request to a target care benefit verify request.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Wait for Care Benefit Verify Request Status Change</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">Waits for a care benefit verify request status change from Pending Confirmation to
              Ready For Verification.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Process Electronic Benefits Verification</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">Sends an Electronic Benefit Verification request to a clearing house, waits for the
              response from MuleSoft, and updates the status of the Care Benefit Verification Request
              record.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Update Coverage Details</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">Update the benefits coverage details in the care benefit verify request and related
              records based on the payor's response.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Validate Essential Care Limit Types</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">
              <p style="margin-bottom:0;" dir="ltr">Validates if all the essential care limit types are present in the payor
                response.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Send Email To Payor</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">Sends an email to the payor with an assessment URL to get patient’s latest benefits
              details.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Send Benefits Summary Email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">Sends a benefits summary email to the healthcare professional with the patient's
              latest benefit details.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Get Benefits Details using Context Service</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">Gets the benefits verification details using context service.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Publish Care Benefit Verify Request Status Change Event</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">Publishes a care benefit verify request status change event when the status of the
              care benefit verify request record is updated.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e69 ">Reverify Benefits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226826e72 ">Reverifies patient’s personal and healthcare details, then proceeds with either an
              electronic or manual benefits reverification. After validating the payor response, the flow
              shares the patient’s benefits summary with the healthcare professional.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Automate Complex Processes with Orchestrations](https://help.salesforce.com/s/articleView?id=platform.orchestrator_flow_orchestrator.htm&language=en_US)
- [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US)
- [Agentforce for Pharmacy Benefits Reverification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce.htm&language=en_US)
- [Pharmacy Benefits Reverification Flows](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce_flows.htm&language=en_US)