---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5215695c4174a9200fda88aada559eb34a797a7d0f3716578866ffd71c6347b1
title: "Subagent: Billing Cycle Management Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_topic_blng_cycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_blng_cycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71b03700408fb0f518596c4d0ae5b01d78eb1e26004ea8a5bc99ba9fb414bb79
description: Guide the Agentforce agent in processing a customer’s request to change the billing date for a selected credit card. The subagent assists the customer in choosing the correct card and setting a new, valid billing date, clearly explaining the effects, including any disclaimers about interest charges, before creating a case to complete the request.
products:
  - Financial Services
release: "264"
---
# Subagent: Billing Cycle Management Request

Guide the Agentforce agent in processing a customer’s request to change the billing date for a selected credit card. The subagent assists the customer in choosing the correct card and setting a new, valid billing date, clearly explaining the effects, including any disclaimers about interest charges, before creating a case to complete the request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74584e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74584e70 ">To configure billing cycle management request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74584e70 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p>Omnistudio Admin</p>
            <p>AND</p>
            <p>Unified Catalog Admin</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Context Service Admin</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74584e70 ">To use billing cycle management request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74584e70 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74584e70 ">To let agent use and manage billing cycle management request subagent as catalog items
            for Whatsapp and Voice:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74584e70 ">Unified Catalog Agent</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74584e70 ">To use and manage billing cycle management request subagent as catalog items for
            Community Portal and Third-Party Websites:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74584e70 ">Unified Catalog Community User</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74584e70 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74584e70 ">Agentforce Service Agent User</td>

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

            <td class="slds-cell-wrap" style="vertical-align:top;">BillingCycleManagementRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acc_card_details.htm&amp;language=en_US" target="_blank">Get Card Details for Account</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_crnt_blng_details.htm&amp;language=en_US" target="_blank">Get Current Billing Cycle Details</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_new_blng_cycle_details.htm&amp;language=en_US" target="_blank">Get New Billing Cycle Details</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_chng_blng_cycle.htm&amp;language=en_US" target="_blank">Create Case for Change Billing Cycle</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="fsc_agent_ser_cust_asst_topic_blng_cycle__ul_x4w_vsw_rfc"><!-- --></a>
              <ul id="fsc_agent_ser_cust_asst_topic_blng_cycle__ul_x4w_vsw_rfc">
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Change Billing Cycle
                    Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Change Billing Cycle Service
                    Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "I want to change my credit card billing cycle date"
- “Help me modify my credit card's billing schedule.”