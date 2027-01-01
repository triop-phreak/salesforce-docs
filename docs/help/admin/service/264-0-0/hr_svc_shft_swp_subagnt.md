---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbc0effcb8fc0af951bf91a51f6c3aee9c2b52c3cd0bccc2daa0c94ecccd2091
title: Shift Swap Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_shft_swp_subagnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_shft_swp_subagnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e39b06f63c8e9eb6c0de7db042754bad44a0e293d749165de4c895b6d3a339f
description: Handles employee requests to swap shifts with coworkers via Deputy, including finding eligible employees for shift swapping and submitting shift swap requests.
products:
  - Service Cloud
release: "264"
---
# Shift Swap Subagent

Handles employee requests to swap shifts with coworkers via Deputy, including finding eligible employees for shift swapping and submitting shift swap requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34288e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34288e55 ">To enable agents in Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34288e55 ">
            <p dir="ltr">Manage AI Agents AND Employee Service: Agentforce</p>
            <p dir="ltr">OR</p>
            <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34288e55 ">To build and manage HR service agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34288e55 ">
            <p dir="ltr">Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p dir="ltr">OR</p>
            <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagent Details

This topic contains potentially sensitive actions. To use this topic, customize this action according to your business’s security requirements. See [Maintain Trust with Agentforce Actions](https://help.salesforce.com/s/articleView?id=service.service_agentforce_trusted_private_actions.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ShiftSwap</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Get Employees For Shift Swap</li>

                <li>Swap Shifts</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>