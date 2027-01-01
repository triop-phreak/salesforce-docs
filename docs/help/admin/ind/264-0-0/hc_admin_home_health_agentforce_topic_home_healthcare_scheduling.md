---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50bbc4cbdd4adbc50dc109f8a4bbb1b8c5163c45c2ec2ac60457720d55ff376a
title: "Subagent: Home Healthcare Scheduling"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_topic_home_healthcare_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 461edc16138ee7736a7bf9649581191b793a2499801ef7990911510939d5f423
description: The Home Healthcare Scheduling subagent guides the user through the home healthcare scheduling workflow by collecting and validating visit details, confirming the plan, and routing the confirmed request to the appropriate start-of-care, recurring, or manual scheduling subagent. It does not schedule visits directly.
products:
  - Health
release: "264"
---
# Subagent: Home Healthcare Scheduling

The Home Healthcare Scheduling subagent guides the user through the home healthcare scheduling workflow by collecting and validating visit details, confirming the plan, and routing the confirmed request to the appropriate start-of-care, recurring, or manual scheduling subagent. It does not schedule visits directly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>
            <td class="slds-cell-wrap" style="vertical-align:top;">HomeHealthcareScheduling</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_scheduling_details_for_home_healthcare_visit.htm&amp;type=5&amp;language=en_US" target="_blank">Get Scheduling Details for Home Healthcare Visit</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_patient_details_for_home_healthcare_visit.htm&amp;type=5&amp;language=en_US" target="_blank">Get Patient Details for Home Healthcare Visit</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_contextual_scheduling_details_for_home_healthcare_visit.htm&amp;type=5&amp;language=en_US" target="_blank">Get Contextual Scheduling Details for Home
                  Healthcare Visit</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_clinical_skills_for_home_healthcare_visits.htm&amp;type=5&amp;language=en_US" target="_blank">Get Clinical Skills for Home Healthcare
                  Visits</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;type=5&amp;language=en_US" target="_blank">Query Records</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_create_clinical_service_request_records_for_home_healthcare.htm&amp;type=5&amp;language=en_US" target="_blank">Create Clinical Service Request Records for Home
                  Healthcare</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances Classified to This Subagent

- "Gather the details needed to schedule a home healthcare visit"
- "Confirm the home healthcare visit plan before scheduling"

#### See Also

- [Create an Agent for Home Healthcare Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.htm&release=264.0.0&type=5 "Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.")