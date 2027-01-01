---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a80f357f5910c2591bd7c62a1b025140b0b3709e7962224f1138e0c4f769d663
title: Get Enablement Program Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_get_enablement_program_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_get_enablement_program_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0749f3f69acda116691eb56df096865b18053783759063f2d9b133cd4f5cc854
description: Employees use this action to fetch the employee enablement programs that they are enrolled in, as well as those their direct reportees are enrolled in. You need to provide the full username (first name and last name) for this action to work. If a manager has more than 2 reportees with the same first and last name, the action will not work and may bring data for any one of them.
products:
  - Service Cloud
release: "264"
---
# Get Enablement Program Action

Employees use this action to fetch the employee enablement programs that they are enrolled in, as well as those their direct reportees are enrolled in. You need to provide the full username (first name and last name) for this action to work. If a manager has more than 2 reportees with the same first and last name, the action will not work and may bring data for any one of them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d78420e55">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78420e58">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78420e55 ">To build and manage Service Agents:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d78420e58 ">
            <p dir="ltr">Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p dir="ltr">OR</p>
            <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

## Action Details

To use this action, customize it according to your business’s security standards. We recommend configuring your agent to confirm the requester's identity before completing this action on their behalf. See [Maintain Trust with Agentforce Actions](https://help.salesforce.com/s/articleView?id=service.service_agentforce_trusted_private_actions.htm&type=5&language=en_US).

The Get Enablement Program action fetches employee enablement program details for up to 3 reportees per manager. For each reportee, the action fetches details for up to 10 employee enablement programs.

To fetch employee enablement program details, this action can handle up to 3 reportees per manager. It can retrieve details for up to 10 enablement programs for all 3 reportees. If the user requests all enablement programs or details about a specific program, the Action will only fetch the metadata, not the assignee details or progress details for each program.

To ensure managers can view the enablement program data of their direct reportees, create sharing settings that give managers access to the employee records of their reportees. This ensures that managers can see the necessary data for their direct reports.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetEnablementProgram</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard invocable Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Get Enablement Program</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inputs</td><td class="slds-cell-wrap" style="vertical-align:top;">Filters (mandatory), User IDs, Program Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Outputs</td><td class="slds-cell-wrap" style="vertical-align:top;">Program Summary</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this Action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Examples of Utterances that Trigger This Action

- “Get me my completed enablement tasks and enablement programs.”
- “Get all the in-progress programs.”
- "Get all the tasks assigned to my reportees."