---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f80932c29bb424d1be5a23480a5b1b7385c14a963b6f8eb865540d27c65c1eee
title: "Subagent: Address Update"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_address_update_user_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_address_update_user_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 723cfe8e6ead67d323450e641249e3c2936ea5199ff86b3d2fecf29a5edcdfc8
description: The Address Update subagent retrieves all addresses associated with the customer, prompts the user to select one, gathers the new address details, and creates a case for the update.
products:
  - Automotive
release: "264"
---
# Subagent: Address Update

The Address Update subagent retrieves all addresses associated with the customer, prompts the user to select one, gathers the new address details, and creates a case for the update.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">AddressUpdate</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US&amp;type=5" target="_blank">Identify Record By Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US&amp;type=5" target="_blank">Query Records</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_topic_config.htm&amp;language=en_US&amp;type=5" target="_blank">Get Topic Config</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_addresses.htm&amp;language=en_US&amp;type=5" target="_blank">Get Financial Account Addresses</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fin_acc_addr_update.htm&amp;language=en_US&amp;type=5" target="_blank">Create Case for Financial Account Address
                  Update</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" id="auto_genai_address_update_user_topic__fsc_agent_ser_asst_topic_funds_transfer_own_ul_x4w_vsw_rfc" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.auto_setup_service_processes_address_update.htm&amp;type=5&amp;language=en_US" target="_blank">Address Update</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Modify the business address for Jane Smith."
- “Change the customer’s primary address on record.”