---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c1d642d31ad2f21377bb7755c621d030b3ae98a7c82b076cf340ed1decd5a27
title: "Routing Scenarios: Examples"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_routing_scenarios_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_routing_scenarios_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6b428dfe296b557d98a7609c2b5b6efad9cf4b39eb78d41ce94428b9aa06538
description: These examples show how the system evaluates and routes inbound replies based on campaign state, routing type, and Reply Mail Management (RMM) settings.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Routing Scenarios: Examples

These examples show how the system evaluates and routes inbound replies based on campaign state, routing type, and Reply Mail Management (RMM) settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7908e67">Scenario and Context</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7908e70">Admin Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7908e73">System Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario and Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e67 "><a name="um_channel_email_routing_scenarios_examples__ul_rc1_zfp_s3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_rc1_zfp_s3c">
                <li><strong>Action</strong>: User replies to the initial marketing email (promotional or
                  transactional). </li>

                <li><strong>Campaign State</strong>: Active (waiting for response) </li>

                <li><strong>Active Conversation Thread</strong>: No </li>

                <li><strong>Conversational Capabilities Enabled</strong>: Yes</li>

              </ul>
            </td>

            <td data-label="Admin Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e70 "><a name="um_channel_email_routing_scenarios_examples__ul_xds_xgy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_xds_xgy_r3c">
                <li><strong>RMM</strong>: Any Setting </li>

                <li><strong>Routing Type</strong>: Omni-Flow (routes to Service agent) or Agentforce Service
                  Agent</li>

              </ul>
            </td>

            <td data-label="System Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e73 "><strong>Flow Triggered</strong>: A flow is active and waiting for the user’s response to the
              campaign email. The reply is routed to the flow, which then routes it to the Service agent
              according to the configured Omni-Flow routing type.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario and Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e67 "><a name="um_channel_email_routing_scenarios_examples__ul_jx5_zgy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_jx5_zgy_r3c">
                <li><strong>Action</strong>: User sends a follow-up reply to an ongoing email thread. </li>

                <li><strong>Campaign State</strong>: Any </li>

                <li><strong>Active Conversation Thread</strong>: Yes </li>

                <li><strong>Conversational Capabilities Enabled</strong>: Yes </li>

              </ul>
            </td>

            <td data-label="Admin Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e70 "><a name="um_channel_email_routing_scenarios_examples__ul_pmx_2hy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_pmx_2hy_r3c">
                <li><strong>RMM</strong>: Any Setting </li>

                <li><strong>Routing Type</strong>: Omni-Flow (routes to Service agent) or Agentforce Service
                  Agent</li>

              </ul>
            </td>

            <td data-label="System Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e73 "><strong>Added to Thread</strong>: An active threaded conversation exists with the user. The
              reply is routed to that active conversation thread with the Agentforce Service
              agent.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario and Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e67 "><a name="um_channel_email_routing_scenarios_examples__ul_xbh_chy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_xbh_chy_r3c">
                <li><strong>Action</strong>: User replies to a standard promotional or transactional email with a
                  question (within 30 days for promotional email). </li>

                <li><strong>Campaign State</strong>: Expired </li>

                <li><strong>Active Conversation Thread</strong>: No </li>

                <li><strong>Conversational Capabilities Enabled</strong>: Yes</li>

              </ul>
            </td>

            <td data-label="Admin Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e70 "><a name="um_channel_email_routing_scenarios_examples__ul_of3_ghy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_of3_ghy_r3c">
                <li><strong>RMM</strong>: Use Agent Conversational Settings </li>

                <li><strong>Routing Type</strong>: Agentforce Service Agent</li>

              </ul>
            </td>

            <td data-label="System Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e73 ">
              <p><strong>New Agent Conversation</strong>: </p>
              <p style="margin-bottom:0;" dir="ltr">No active flow or open conversation
                exists. The <strong>Use Agent Conversational Settings</strong> option is configured to resolve
                remaining messages. The reply is routed directly to the configured agent, creating a
                conversation.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario and Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e67 "><a name="um_channel_email_routing_scenarios_examples__ul_jgt_3hy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_jgt_3hy_r3c">
                <li><strong>Action</strong>: Email client sends an automated out-of-office (OOO) reply. </li>

                <li><strong>Campaign State</strong>: Any </li>

                <li><strong>Active Conversation Thread</strong>: Any </li>

                <li><strong>ConversationalCapabilities Enabled</strong>: Any </li>

              </ul>
            </td>

            <td data-label="Admin Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e70 "><a name="um_channel_email_routing_scenarios_examples__ul_wtc_nhy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_wtc_nhy_r3c">
                <li><strong>RMM</strong>: Default or Custom RMM (Delete Auto-Replies = Yes) <strong>Routing Type:</strong>
                  Any</li>

              </ul>
            </td>

            <td data-label="System Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e73 "><strong>Message Deleted</strong>: RMM detects an out-of-office (OOO) auto-reply and deletes the
              message.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario and Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e67 "><a name="um_channel_email_routing_scenarios_examples__ul_hcz_lhy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_hcz_lhy_r3c">
                <li><strong>Action</strong>: User replies with Stop or Unsubscribe. </li>

                <li><strong>Campaign State</strong>: Any </li>

                <li><strong>Active Conversation Thread</strong>: Any </li>

                <li><strong>Conversational Capabilities Enabled</strong>: any</li>

              </ul>
            </td>

            <td data-label="Admin Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e70 "><a name="um_channel_email_routing_scenarios_examples__ul_pwk_khy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_pwk_khy_r3c">
                <li><strong>RMM</strong>: Any setting </li>

                <li><strong>Routing Type</strong>: Any</li>

              </ul>
            </td>

            <td data-label="System Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e73 "><strong>Opt-Out Processed</strong>: The system detects an opt-out keyword in the reply,
              unsubscribes the user (if a communication subscription is associated), and ends the
              conversation if one is active.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario and Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e67 "><a name="um_channel_email_routing_scenarios_examples__ul_n35_nhy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_n35_nhy_r3c">
                <li><strong>Action</strong>: User replies to a standard promotional or transactional email. </li>

                <li><strong>Campaign State</strong>: Any </li>

                <li><strong>Active Conversation Thread</strong>: No </li>

                <li><strong>Conversational Capabilities Enabled</strong>: No</li>

              </ul>
            </td>

            <td data-label="Admin Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e70 "><a name="um_channel_email_routing_scenarios_examples__ul_ahz_khy_r3c"><!-- --></a>
              <ul id="um_channel_email_routing_scenarios_examples__ul_ahz_khy_r3c">
                <li><strong>RMM</strong>: Custom RMM (Forward to Inbox = Yes) OR Default RMM (Forward to Inbox = Yes) </li>

                <li><strong>Routing Type</strong>: Not Applicable </li>

              </ul>
            </td>

            <td data-label="System Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d7908e73 "><strong>Forwarded to Inbox</strong>: A Reply Mail Management rule intercepts the reply and
              forwards it to the designated external email address.</td>

          </tr>
        </tbody>
      </table>