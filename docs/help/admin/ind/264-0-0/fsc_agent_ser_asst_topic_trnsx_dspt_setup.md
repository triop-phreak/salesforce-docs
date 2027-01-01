---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaa9e0328e436252de0c512a981379a5309218787feee1f14995cc9eab2c50a3
title: Set Up Transaction Dispute Intake Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_topic_trnsx_dspt_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_trnsx_dspt_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d377f74926faed194bca2cc875d141ce215d8cb972e109b847016a0509651ab4
description: Use these steps to set up the Transaction Dispute Intake subagent for Agentforce Banking Service Employee Assistance.
products:
  - Financial Services
release: "264"
---
# Set Up Transaction Dispute Intake Subagent

Use these steps to set up the Transaction Dispute Intake subagent for Agentforce Banking Service Employee Assistance.

1. Assign Unified Catalog permissions. See [Unified Catalog User Permissions for Financial Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&language=en_US).
2. Configure Transaction Dispute Management service process using Unified Catalog. See [Setup and Configuration for Financial Service Processes in Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&language=en_US).
3. Set up transaction enrichment in Transaction Dispute Intake subagent through dispute intake Omniscript, business rules, and integration with any enrichment provider. See [Transaction Enrichment for Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_transaction_enrichment.htm&language=en_US).
4. [Configure the picklist values required for Fund Flow Direction field on Dispute Item object](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_picklist_values.htm&language=en_US).
5. [Configure Dispute Reason Codes and Reason Subcodes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_dispute_reason_codes_and_reason_subcodes.htm&language=en_US) and make sure that these codes are available by executing the FSCTxnDisputeMgmt\_GetReasonCode and FSCTxnDisputeMgmt\_GetReasonSubCode Integration Procedures in the Preview mode.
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
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d356504e131">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d356504e134">Picklist Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d356504e131 ">Type</td>

                    <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d356504e134 ">Credit</td>

                  </tr>
                  <tr class="">
                    <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d356504e134 ">Debit</td>

                  </tr>
                </tbody>
              </table>
8. Create custom text fields for Acquirer Reference Number and Card Acceptor Name on the Financial Account Transaction object. The agent needs these fields to retrieve merchant-related details from third-party enrichment providers. See how to [Create a Custom Field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US).
9. Update the Data Mappers within Integration Procedures to include the newly created Acquirer Reference Number and Card Acceptor Name fields in the API payload for third-party enrichment providers.
    1. Open the **FSC\_GetFinancialAccountTransactions** Integration Procedure.
    2. If you’re using FSC Standard objects, navigate to the FSCGetStandardFinancialAccountTransactions element. If you’re using FSC Managed package objects, navigate to the FSCGetFinancialAccountTransactions element.
    3. Clone the associated Data Mapper to create a new version.
    4. Move the custom Acquirer Reference Number and Card Acceptor Name text fields from Available Fields to Selected Fields.
    5. Navigate to the FSCTransformFinancialAccountTransactions element in the Integration Procedure.
    6. Clone the associated Data Mapper to create a new version.
    7. In the cloned Data Mapper, add required formulas for the fields and update the transform mappings to include them.
    8. Click **Execute**.
    9. Click **Configure Agentforce**.
    10. Click **Save**.
    11. Activate the Integration Procedure.
10. [Setup and Configure Banking Service Employee Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_setup_parent.htm&language=en_US).