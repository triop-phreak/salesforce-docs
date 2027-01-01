---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c2a34b20198f012de0357774867abbadda7191216802f2e7256555085b5efcf
title: Pharmacy Benefits Reverification Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_agentforce_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39b4c201a0b91c52328a52cfd24e4b01d5a9ec539b6e2cdf04842efab094d80f
description: Use the prebuilt flows to automate the various tasks within Pharmacy Benefits Reverification. Customize the flows to run patient support programs according to your requirements.
products:
  - Life Sciences
release: "264"
---
# Pharmacy Benefits Reverification Flows

Use the prebuilt flows to automate the various tasks within Pharmacy Benefits Reverification. Customize the flows to run patient support programs according to your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Flows in Pharmacy Benefits Reverification">
        <caption>Flows in Pharmacy Benefits Reverification</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147580e69">Flow</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147580e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d147580e69 ">Update Verification Request Status to Received Confirmation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147580e72 ">Updates the status of the care benefit verify request record to Received
              Confirmation, when the patient completes the assessment for benefits
              reverification.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d147580e69 ">Get Details for Benefits Reverification Email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147580e72 ">Gets the details for the benefits reverification email and sends it to the
              associated prompt template as prompt instructions. </td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d147580e69 ">Summarize Patient Response</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147580e72 ">Summarizes the patient’s existing and updated personal, drug, healthcare
              provider, pharmacy, and insurance details.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d147580e69 ">Update Patient’s Personal and Healthcare Details</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147580e72 ">
              <p style="margin-bottom:0;" dir="ltr">Updates the benefits verification request and associated records with
                the patient's latest personal and healthcare details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d147580e69 ">Upsert Context Service Data</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147580e72 ">Updates or inserts context service data.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)