---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cee6d70cde27fa7d2c87eab5ce808ac5e46dc731bc36e4cd293e006b994ecec
title: "Subagent: Call Script for Collections"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/agent_ref_collections_topics_call_script.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_topics_call_script.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bb7a8a6276b2a92add5dcd9ddcb0c20e93f148c92aceee1c7434462e8de4d9d
description: Gets recent voice call records and their transcripts, truncates the combined transcript text to a predefined character length, and provides the summary to the user. Also, gathers notes associated with the collection plan, combines note titles and text previews, truncates this combined text to a predefined length, and provides the summary to the user. Compiles a call script for collections specialists for their next customer conversation.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Subagent: Call Script for Collections

Gets recent voice call records and their transcripts, truncates the combined transcript text to a predefined character length, and provides the summary to the user. Also, gathers notes associated with the collection plan, combines note titles and text previews, truncates this combined text to a predefined length, and provides the summary to the user. Compiles a call script for collections specialists for their next customer conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections and Recovery Assistance both for employees and customers. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11968e64">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11968e64 ">To create call scripts for collection plans:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11968e64 ">Collections and Recovery Specialist</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11968e64 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11968e64 ">Use Agentforce Default Agent user permission</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11968e64 ">To run prompt templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11968e64 ">Execute Prompt Templates user permission</td>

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

            <td class="slds-cell-wrap" style="vertical-align:top;">CallScriptForCollections</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_object_by_name.htm&amp;language=en_US" target="_blank">Identify Object by Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US" target="_blank">Get Record Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_compile_script.htm&amp;language=en_US" target="_blank">Compile Script for Next Call Based on Previous Collections
                  Interactions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Example Utterances

- “Generate Call script for Collection Plan 1Euxx0000004CAeCAM”
- “Generate Call script for Collection Plan with name CP-000000002”
- “Generate Call script”
- “Generate Call script for 1Euxx0000004CAeCAM”