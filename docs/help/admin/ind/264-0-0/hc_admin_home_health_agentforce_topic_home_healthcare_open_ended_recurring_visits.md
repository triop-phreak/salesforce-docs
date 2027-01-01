---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df50397823d5eb2f12605c43acbdebd8f51d052cd41d1e36c0429494022430a9
title: "Subagent: Home Healthcare Open-ended Recurring Visits"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_topic_home_healthcare_open_ended_recurring_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_open_ended_recurring_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4eada0f734b3f584ed8b77b6c69be0382ccc0f004c7c17b6ff5bd3de16759cd
description: The Home Healthcare Open-ended Recurring Visits subagent manages the automated scheduling of open-ended, recurring home healthcare visits based on a patient's care service visit plan. It creates upcoming visits using the defined scheduling inputs.
products:
  - Health
release: "264"
---
# Subagent: Home Healthcare Open-ended Recurring Visits

The Home Healthcare Open-ended Recurring Visits subagent manages the automated scheduling of open-ended, recurring home healthcare visits based on a patient's care service visit plan. It creates upcoming visits using the defined scheduling inputs.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">HomeHealthcareRecurringVstSchd</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;type=5&amp;language=en_US" target="_blank">Query Records</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_extract_fields_values.htm&amp;type=5&amp;language=en_US" target="_blank">Extract Fields and Values from User
                  Input</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;type=5&amp;language=en_US" target="_blank">Update Record</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances Classified to This Subagent

- "Schedule home visits starting 1st Jan for wound cleaning"
- "Create the next window of upcoming visits for this care service visit plan"

#### See Also

- [Create an Agent for Home Healthcare Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.htm&release=264.0.0&type=5 "Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.")