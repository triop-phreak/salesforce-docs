---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a3ecc27c2bd4e44b4c64a1996f1bc425592764be5651e08b58c37cbb01e5af8
title: Agent Templates, Subagents, and Actions in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agent_templates_topics_actions_health_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agent_templates_topics_actions_health_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1b8d352bb65ee5bcb2573fa6996e971246b670ab75b4791b69487040868f4d4
description: Use predefined agent templates in Health Cloud to quickly deploy AI-powered agents with ready-to-use subagents and actions for the Contact Center, Home Health, Patient Healthcare, Provider Matching, and Public Health.
products:
  - Health
release: "264"
---
# Agent Templates, Subagents, and Actions in Health Cloud

Use predefined agent templates in Health Cloud to quickly deploy AI-powered agents with ready-to-use subagents and actions for the Contact Center, Home Health, Patient Healthcare, Provider Matching, and Public Health.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Beginning in April 2026, agent topics are now called subagents. There are no changes to functionality. During this transition, you may see a mix of the new and previous terms in our documentation.

This is a summary of the agent templates, subagents, and actions available in Health Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d160979e77">Name</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d160979e80">Agent Template</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d160979e83">Standard Subagents</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d160979e86">standARD Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d160979e77 ">Agentforce for Contact Center</td>

          <td data-label="Agent Template" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d160979e80 ">Agentforce Employee Agent</td>

          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_patient_data_rtrv.htm&amp;release=264.0.0&amp;type=5" title="Provides contact center reps with real-time patient data from external EMR systems by using the US Core Data Set(USCDI) FHIR APIs during patient interactions. This data includes demographic, clinical, and administrative information, such as medical history, treatment plans, and current health status.">Patient Data Retrieval</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_patient_data.htm&amp;language=en_US" target="_blank">Get Patient Data from EMR</a></td>

        </tr>
        <tr class="">
          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_patient_data_mgmt.htm&amp;release=264.0.0&amp;type=5" title="Manages patient-related clinical and administrative data for various purposes by interacting with Electronic Medical Record (EMR) systems. Automates FHIR-based operations, such as patient registration, communication, and medication management.">Patient Data Management</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_generate_fhir_payload.htm&amp;language=en_US" target="_blank">Generate FHIR Payload</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_register_a_patient.htm&amp;language=en_US" target="_blank">Register a Patient in EMR</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_eligibility_and_benefit_verf.htm&amp;release=264.0.0&amp;type=5" title="Verifies a patient's eligibility and benefits for healthcare providers.">Eligibility and Benefit Verification for Providers</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_patient_member_plans.htm&amp;type=5&amp;language=en_US" target="_blank">Get Patient Member Plan</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_input_for_ebv.htm&amp;type=5&amp;language=en_US" target="_blank">Get Input for Eligibility and Benefit
                  Verification</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_generate_fhir_payload_ebv.htm&amp;type=5&amp;language=en_US" target="_blank">Generate FHIR Payload for Eligibility and Benefit
                  Verification</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_send_ebv_request.htm&amp;type=5&amp;language=en_US" target="_blank">Send Eligibility and Benefit Verification Request</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d160979e77 ">Agentforce for Home Health</td>

          <td data-label="Agent Template" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d160979e80 ">Agentforce Employee Agent</td>

          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare.htm&amp;release=264.0.0&amp;type=5" title="The Patient Home Healthcare Management subagent summarizes patient medical information and healthcare history for home healthcare on the Patient Account record page. The subagent extracts home visit requirements, including quotes and benefit information, from voice call transcripts and offers information and recommendations on home healthcare services using Salesforce knowledge articles.">Patient Home Healthcare Management</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d160979e86 "><a name="hc_admin_agent_templates_topics_actions_health_cloud__ul_ahx_nxy_pfc"><!-- --></a>
            <ul id="hc_admin_agent_templates_topics_actions_health_cloud__ul_ahx_nxy_pfc">
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_answer_questions_with_knowledge.htm&amp;language=en_US" target="_blank">Answer Questions with Knowledge</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_extract_homevisit_requirements.htm&amp;language=en_US" target="_blank">Extract Patient Home Visit
                  Requirements</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US" target="_blank">Get Record Details</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_summarize_homehealthcare_details.htm&amp;language=en_US" target="_blank">Summarize Patient Home Healthcare
                  Details</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_voicecall.htm&amp;release=264.0.0&amp;type=5" title="The Patient Home Healthcare Management on Voice Call subagent identifies the patient account from a voice call record and drafts a comprehensive summary of the patient’s medical information and healthcare history for home healthcare. The subagent extracts home visit requirements, including quotes and benefit information, from voice call transcripts and provides recommendations based on Salesforce knowledge articles.">Patient Home Healthcare Management on Voice Call</a></td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e77 ">Agentforce for Patient Healthcare</td>

          <td data-label="Agent Template" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e80 ">Agentforce Employee Agent</td>

          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_topic_patient_summary.htm&amp;release=264.0.0&amp;type=5" title="The Patient Healthcare Management subagent summarizes patient medical information and healthcare history and offers recommendations on healthcare services based on data libraries.">Patient
              Healthcare Management</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US&amp;type=5" target="_blank">Identify Record by Name</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_answer_questions_with_knowledge.htm&amp;language=en_US&amp;type=5" target="_blank">Answer Questions with Knowledge</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_summarize_healthcare_details.htm&amp;language=en_US&amp;type=5" target="_blank">Summarize Patient Healthcare Details</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d160979e77 ">Agentforce for Payer Contact Center</td>

          <td data-label="Agent Template" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d160979e80 ">Agentforce Employee Agent</td>

          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_claim_service_assistance.htm&amp;release=264.0.0&amp;type=5" title="Resolve member and provider queries about claims.">Claims Service Assistance</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_find_claim.htm&amp;language=en_US" target="_blank">Find Claim</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_claim_summary.htm&amp;language=en_US" target="_blank">Get Claim Summary</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_member_coverage_assistance.htm&amp;release=264.0.0&amp;type=5" title="Resolve member queries about coverage, benefits, and plan details.">Member Coverage Assistance </a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_fetch_individual_record_id.htm&amp;language=en_US" target="_blank">Fetch Individual Record ID</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_find_specific_member_coverage.htm&amp;language=en_US" target="_blank">Find Specific Member Coverage</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_member_coverage_summary.htm&amp;language=en_US" target="_blank">Get Member Coverage Summary</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_subagent_prior_authorization_assistance.htm&amp;release=264.0.0&amp;type=5" title="Handles all inquiries about a member's healthcare prior authorizations including prior authorization status, care request details, prior authorization summaries, approval or denial outcomes, and prior authorization history.">Prior Authorization Assistance</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_fetch_prior_authorization.htm&amp;language=en_US" target="_blank">Fetch Prior Authoization</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_find_member.htm&amp;language=en_US" target="_blank">Find Member</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_prior_authorization_summary.htm&amp;language=en_US" target="_blank">Get Prior Authorization Summary</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_subagent_provider_netwotk_search.htm&amp;release=264.0.0&amp;type=5" title="Handles finding providers and comparing networks to see if a provider is in or out of network for a specific member.">Provider Network Search</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_hc_get_provider_npi.htm&amp;language=en_US" target="_blank">Get Provider NPI</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_hc_execute_generic_emr_request.htm&amp;language=en_US" target="_blank">Execute Generic EMR Request</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_gen_prvd_srch_payload.htm&amp;language=en_US" target="_blank">Generate Provider Directory Search
                  Payload</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d160979e77 ">Agentforce for Health Engagement</td>

          <td data-label="Agent Template" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d160979e80 ">Agentforce Service Agent</td>

          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_subagent_prvd_directory.htm&amp;release=264.0.0&amp;type=5" title="Answers provider network and discovery questions using FHIR-aligned, CMS-compliant APIs to deliver accurate, conversational, and interoperable experiences across portals and contact centers.">Provider Network Search and Queries</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_gen_prvd_srch_payload.htm&amp;language=en_US" target="_blank">Generate Provider Directory Search
              Payload</a></td>

        </tr>
        <tr class="">
          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_subagent_member_data_queries.htm&amp;release=264.0.0&amp;type=5" title="Answers member data questions using PDex FHIR-aligned, CMS-compliant APIs to deliver accurate, conversational, and interoperable experiences across portals.">Member Data Queries</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_gen_member_srch_payload.htm&amp;language=en_US" target="_blank">Generate Member Search Payload </a></td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e77 ">Agentforce for Provider Matching</td>

          <td data-label="Agent Template" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e80 ">Patient and Member Services</td>

          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_topic_provider_matching.htm&amp;release=264.0.0&amp;type=5" title="The Provider Matching subagent helps patients and members quickly and efficiently find relevant healthcare providers. By automating and streamlining the provider search process, patients can quickly access accurate and personalized provider recommendations. This reduces the time and effort spent in searching for a provider, leading to an improved experience and ultimately better care outcomes.">Provider Matching</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_find_matching_providers.htm&amp;language=en_US" target="_blank">Find Matching Providers</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_find_providers_info.htm&amp;language=en_US" target="_blank">Find Provider Info</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e77 ">Agentforce for Public Health</td>

          <td data-label="Agent Template" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e80 ">Agentforce Employee Agent</td>

          <td data-label="Standard Subagents" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e83 "><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_agent_topic_case_mgmt.htm&amp;release=264.0.0&amp;type=5" title="Assists case investigators, case intake specialists, and admin managers in performing key tasks, such as case reporting, assignment, classification, generating public health case and investigation summaries, and managing duplicate cases.">Disease Surveillance Case Management</a></td>

          <td data-label="standARD Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d160979e86 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_classify_cases.htm&amp;language=en_US" target="_blank">Classify Case (ClassifyCase)</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_case_summary.htm&amp;type=5&amp;language=en_US" target="_blank">Summarize Disease Surveillance case</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_disease_investigation_summary.htm&amp;type=5&amp;language=en_US" target="_blank">Summarize Disease Investigation
                  Details</a></li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>