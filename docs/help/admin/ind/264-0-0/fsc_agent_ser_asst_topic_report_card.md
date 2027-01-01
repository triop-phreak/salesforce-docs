---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f13756c52e72d4ef13363960efe768e6471a4e7c5068990dcb0f9e3fbc6bbd76
title: "Subagent: Report and Replace a Card"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_topic_report_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_report_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9443900edd5c2814a48149bf12c294ec2bc7879be3230b60d60597ee690c712a
description: Helps service reps raise a request to report a lost, stolen, destroyed, or captured credit or debit card to prevent unauthorized use, and manage replacement requests. This topic retrieves customer card details and creates a case to permanently block the card and order a replacement. Handles permanent closures rather than temporary locks.
products:
  - Financial Services
release: "264"
---
# Subagent: Report and Replace a Card

Helps service reps raise a request to report a lost, stolen, destroyed, or captured credit or debit card to prevent unauthorized use, and manage replacement requests. This topic retrieves customer card details and creates a case to permanently block the card and order a replacement. Handles permanent closures rather than temporary locks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d342969e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d342969e67 ">To configure and use report and replace a card subagent for Financial Services:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d342969e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Access Banking Service Assistance</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d342969e67 ">To use Agentforce Employee Agent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d342969e67 ">Manage AI Agents and Manage Agentforce Employee Agents</td>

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

            <td class="slds-cell-wrap" style="vertical-align:top;">ReportReplaceCard</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record By Name</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acc_card_details.htm&amp;language=en_US" target="_blank">Get Card Details for Account</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_block_card.htm&amp;language=en_US" target="_blank">Create Case to Block Card</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Report and Replace
                    Cards Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Report and Replace Cards
                    Service Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Topic

- "Can you guide me on how to report a lost card and order its replacement?"