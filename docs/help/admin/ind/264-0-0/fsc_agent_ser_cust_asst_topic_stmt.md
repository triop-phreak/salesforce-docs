---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1335d4f020db9f1ccd31a4f0d3f1ea4488c2e75a2b296204124da5749295bdfe
title: "Subagent: Financial Account Statement Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_topic_stmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_stmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dafe4d728929ff2a9488f175aa8d871e1b3390a15055dc12e9840a27df18d3d8
description: Helps customers request copies of their checking or savings account statements. Collects details such as the selected account, statement period (predefined or custom dates), and delivery method (Email or Post). Confirms all details of the request and creates a case for fulfillment.
products:
  - Financial Services
release: "264"
---
# Subagent: Financial Account Statement Request

Helps customers request copies of their checking or savings account statements. Collects details such as the selected account, statement period (predefined or custom dates), and delivery method (Email or Post). Confirms all details of the request and creates a case for fulfillment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182196e68">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182196e68 ">To configure financial account statement request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182196e68 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Salesforce Foundations Standard permission set</p>
            <p>AND</p>
            <p>Industry Service Excellence </p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio Admin</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182196e68 ">To use financial account statement request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182196e68 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Salesforce Foundations Standard permission set</p>
            <p>AND</p>
            <p>Industry Service Excellence </p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182196e68 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182196e68 ">Agentforce Service Agent User</td>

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

            <td class="slds-cell-wrap" style="vertical-align:top;">FinclAcctStatementRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_addresses.htm&amp;language=en_US" target="_blank">Get Financial Account Addresses</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_req_stmt_copies.htm&amp;language=en_US" target="_blank">Create Case for Request Statement Copies</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="fsc_agent_ser_cust_asst_topic_stmt__ul_x4w_vsw_rfc"><!-- --></a>
              <ul id="fsc_agent_ser_cust_asst_topic_stmt__ul_x4w_vsw_rfc">
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Request Statement
                    Copies Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Request Statement Copies
                    Service Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Can you send me my transaction history for the last three months?"
- “Fetch my account statement”