---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77f4d0b9dcc3eb59c5ad44cb973a79b305dd1490bf206026bc1364d19461b279
title: "Subagent: Payment Due Date Modification"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_topic_pmt_due_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_pmt_due_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5bdccac903a4b2f5219f77bfcc1a00204ba0654e171a2f8ad65dee268236fa0
description: Handles requests on modifying the due date for customers' recurring financial account payments. Captures new payment terms, checks eligibility, and creates a case for the due date modification request.
products:
  - Financial Services
release: "264"
---
# Subagent: Payment Due Date Modification

Handles requests on modifying the due date for customers' recurring financial account payments. Captures new payment terms, checks eligibility, and creates a case for the due date modification request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164031e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164031e67 ">To configure and use payment due date modification subagent for Financial
            Services:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164031e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Access Banking Service Assistance</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164031e67 ">To use Agentforce Employee Agent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164031e67 ">Manage AI Agents and Manage Agentforce Employee Agents</td>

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

            <td class="slds-cell-wrap" style="vertical-align:top;">PaymentDueDateModification</td>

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
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_updt_terms_for_payment_due_date_mod.htm&amp;language=en_US" target="_blank">Get Updated Terms for Payment Due Date Modification</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_create_payment_due_date_mod_case.htm&amp;language=en_US" target="_blank">Create Payment Due Date Modification Case</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Payment Due Date
                    Modification Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Payment Due Date Modification
                    Service Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "I want to change my payment due date to the 15th of each month"
- "Can I modify when my monthly mortgage payment is due?"