---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e956675112bc7d08cb2de2fbf724d7f9a886a156fe16bb35b5874a69618daa2
title: "Subagent: Transaction Dispute Intake Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_topic_trnsx_dispute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_trnsx_dispute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8138c16728a7807ef51a280490ff98c179a8ef79f679a3cffb2ebc157850bb30
description: Facilitate the official process for a customer to challenge an incorrect, fraudulent, or unauthorized charge on their account. The subagent collects transaction details and creates a dispute case for review.
products:
  - Financial Services
release: "264"
---
# Subagent: Transaction Dispute Intake Request

Facilitate the official process for a customer to challenge an incorrect, fraudulent, or unauthorized charge on their account. The subagent collects transaction details and creates a dispute case for review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d230669e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">To configure transaction dispute intake request subagent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">To use transaction dispute intake request subagent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">
              <p>Financial Services Cloud Extension OR FSC Service</p>
              <p>AND</p>
              <p>Industry Service Excellence</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">To let agent use and manage transaction dispute intake request subagent as catalog
              items for Whatsapp and Voice:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">Unified Catalog Agent</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">To use and manage transaction dispute intake request subagent as catalog items for
              Community Portal and Third-Party Websites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">Unified Catalog Community User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">To run expression sets and lookup tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">Business Rule Engine Runtime permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e74 ">Agentforce Service Agent User</td>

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

              <td class="slds-cell-wrap" style="vertical-align:top;">RaiseTransactionDisputeRequest</td>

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
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_transactions.htm&amp;language=en_US" target="_blank">Get Financial Account Transactions</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_enrich_trnsx.htm&amp;language=en_US" target="_blank">Get Enriched Details of Transactions</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_reason_codes_trnsx.htm&amp;language=en_US" target="_blank">Get Reason Code for Transactions</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_reason_subcode_trnsx.htm&amp;language=en_US" target="_blank">Get Reason SubCode for Transactions</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_trnsx_dispt.htm&amp;language=en_US" target="_blank">Create Case for Transaction Dispute</a>
                </p>
              </td>

            </tr>
          </tbody>
        </table>

## Examples of Utterances That Trigger This Subagent

- "I see a charge on my account that I didn't authorize"
- "There's a fraudulent transaction I need to dispute on my credit card"

## Set Up Transaction Dispute Intake Request Subagent

Use these steps to set up the Transaction Dispute Intake Request subagent for Agentforce Banking Service Customer Assistance.

1. Assign Unified Catalog permissions. See [Unified Catalog User Permissions for Financial Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&language=en_US).
2. Configure Transaction Dispute Management service process using Unified Catalog. See [Setup and Configuration for Financial Service Processes in Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&language=en_US).
3. Set up transaction enrichment in Transaction Dispute Intake Request subagent through dispute intake Omniscript, business rules, and integration with any enrichment provider. See [Transaction Enrichment for Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_transaction_enrichment.htm&language=en_US).
4. [Configure the picklist values required for the Fund Flow Direction field on Dispute Item object](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_picklist_values.htm&language=en_US).
5. [Configure Dispute Reason Codes and Reason Subcodes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_dispute_reason_codes_and_reason_subcodes.htm&language=en_US) and make sure that these codes are available by executing the `FSCTxnDisputeMgmt_GetReasonCode` and `FSCTxnDisputeMgmt_GetReasonSubCode` Integration Procedures in the Preview mode.
6. For fields on dispute-related objects, update the field-level security. See [Assign Transaction Dispute Management Permissions to User](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_transaction_dispute_management_permissions_to_user.htm&language=en_US).
7. Activate picklist values for the Type field on the Financial Account Transaction object.
    1. In Setup, go to **Object Manager**.
    2. Locate the Financial Account Transaction object and click **Fields & Relationships**.
    3. For the Type field, add these picklist values.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                    <colgroup>
                      <col style="width:50%">
                      <col style="width:50%">
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230669e420">field</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230669e423">picklist value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e420 ">Type</td>

                        <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d230669e423 ">
                          <ul>
                            <li>Credit</li>

                            <li>Debit</li>

                          </ul>
                        </td>

                      </tr>
                    </tbody>
                  </table>
8. Create custom text fields for Acquirer Reference Number and Card Acceptor Name on the Financial Account Transaction object. The agent needs these fields to retrieve merchant-related details from third-party enrichment providers. See how to [Create a Custom Field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US).
9. [Setup and Configure Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_setup.htm&language=en_US).