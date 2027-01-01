---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc365c8e8980676eabb962ca23af90110fc2c90f75d59340ddc8c25567ac6a8d
title: "Subagent: Pre-Meeting Assistance for Relationship Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_rela_asst_topic_premeeting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_rela_asst_topic_premeeting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27c8b0318fce26d785fdf280cd77f089bc5631db4181b64be90958f39ebb7958
description: Helps relationship managers effectively prepare for meeting activities. Extracts information from one or more objects and generates a tearsheet. Users can specify the name, template, and format using data from records and an input editor directly within the conversation.
products:
  - Financial Services
release: "264"
---
# Subagent: Pre-Meeting Assistance for Relationship Management

Helps relationship managers effectively prepare for meeting activities. Extracts information from one or more objects and generates a tearsheet. Users can specify the name, template, and format using data from records and an input editor directly within the conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d301157e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d301157e58 ">To configure pre-meeting assistance:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d301157e58 ">Access Banking Relationship Assistance</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d301157e58 ">To use Agentforce Employee Agent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d301157e58 ">Manage AI Agents and Manage Agentforce Employee Agents</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d301157e58 ">To run prompt templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d301157e58 ">Execute Prompt Templates user permission</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d301157e58 ">To run flows associated with agent actions</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d301157e58 ">Run Flows app permission</td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">PreMeetingAssistance</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a>
              </p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_smry_doc.htm&amp;language=en_US" target="_blank">Create Summary Document</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- “Prepare a customer overview document before my meeting”
- “Provide a document outlining the relationship history and current status”