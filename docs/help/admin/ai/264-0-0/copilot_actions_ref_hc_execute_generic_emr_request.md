---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3027b898cfdeabdba4f08c672a90e8ce8f9b689e9d907cbba3050cd886e84b75
title: Health | Execute Generic EMR Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_hc_execute_generic_emr_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_hc_execute_generic_emr_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2aad63fc9bdd17c2beb10cf7fc88714862e7970e7c2d64de608a9db03a514821
description: Sends FHIR data to an external FHIR server.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Health | Execute Generic EMR Request

Sends FHIR data to an external FHIR server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d141994e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141994e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141994e82 ">To use this action:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d141994e85 ">
            <p>Use Contact Center AI Assistive Agent</p>
            <p>AND</p>
            <p>Contact Center Agent for Health Cloud
              permission set </p>
            <p>AND</p>
            <p>Prompt Template User </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Data Cloud User</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d141994e82 d141994e85 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note The agent uses public FHIR APIs to retrieve patient data in real time, including demographic data, clinical information such as prescriptions, lab results, health conditions, procedures, referrals, and care plans, and administrative data such as visit encounters and coverage from any certified EMR such as Epic, Oracle Cerner, and AthenaHealth. Data retrieval has been tested in the publicly available sandbox environments of these EMRs.

The agent leverages a pre-packaged [MuleSoft API](https://anypoint.mulesoft.com/exchange/org.mule.examples/generic-fhir-client-api/minor/1.2/console/method/%233963/) to interact with these FHIR endpoints. To enable the integration, provide the EMR-specific FHIR base URLs and credentials outlined on the [MuleSoft setup](https://www.mulesoft.com/exchange/org.mule.examples/generic-system-app/minor/1.3/pages/hb1-pmy/Setup/) page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note The user interface of this product is available only in English and may not be fully supported in other languages.

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GenericRequestEmr</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action run one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_cs_agentforce_for_contact_center.htm&amp;type=5&amp;language=en_US" target="_blank">Agentforce for Provider Contact Center</a></td></tr></tbody></table>