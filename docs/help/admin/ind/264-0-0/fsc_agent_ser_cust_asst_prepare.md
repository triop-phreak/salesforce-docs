---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f42dd404d4f7d6de6850653dca6eb7c639e18529170da91d6cffaebd9ba87cf2
title: Prepare Your Org for Agentforce Banking Service Customer Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab9f1eda336720519ac16480455e0be7ca9f32e6af9d9a7d3f9919713cf9a2bf
description: Before you get started with Agentforce Banking Service Customer Assistance, configure field-level security for the Case object and prepare your data records to support banking inquiries. If you use FSC Standard objects, add picklist values to the Issued Card object and enable the required financial account settings.
products:
  - Financial Services
release: "264"
---
# Prepare Your Org for Agentforce Banking Service Customer Assistance

Before you get started with Agentforce Banking Service Customer Assistance, configure field-level security for the Case object and prepare your data records to support banking inquiries. If you use FSC Standard objects, add picklist values to the Issued Card object and enable the required financial account settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86372e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86372e74 ">To add field and set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86372e74 ">Manage Profiles and Permission Sets AND Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86372e74 ">To use Get Financial Account Details and Get Financial Account Transactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86372e74 ">Financial Services Cloud Extension OR Financial Services Cloud Foundations OR FSC
              Service</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Make sure your org is provisioned with these add-on licenses
    - AgentforceServiceAgentAddon
    - FSCServiceAddOn
    - IndustriesServiceExcellenceAddOn
    - OmnistudioDesignerAddOn
    - BREDesignerAddon
    - OmnistudioRuntimeAddOn
    - UniversalCreditMetering

1. Configure field-level security for the AccountId field and the SourceId field on the Case object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Case, and then select **Case**.
    3. Select **Fields & Relationships**.
    4. Select **AccountId**, and click **Set Field-Level Security**.
    5. Select **Visible** and deselect **Read-Only** for the profiles.
    6. Similarly, update field-level security for the SourceId field on the Case object.
    7. Save your changes.
2. If you’re using FSC Standard objects, [enable Financial Account Management Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_financial_account_management.htm&language=en_US).
3. If you’re using FSC Standard objects, [enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&language=en_US) to retrieve real-time account and transaction data from the external core banking system.
4. To capture the status of issued cards for card-related subagents, add picklist values to the Issued Card fields. Complete this step only if you are using FSC Standard objects.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Issued Card, and then select **Issued Card**.
    3. Select **Fields & Relationships**.
    4. For the required fields, add these picklist values.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:60.317460317460316%">
                  <col style="width:39.682539682539684%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86372e287">field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86372e290">picklist value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d86372e287 ">Type</td>

                    <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86372e290 ">
                      <ul>
                        <li>Credit Card</li>

                        <li>Debit Card</li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d86372e287 ">Status</td>

                    <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86372e290 ">
                      <ul>
                        <li>Active</li>

                        <li>Inactive</li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>
5. Create records for Financial Account, Financial Account Party, Financial Account Balance, Financial Account Transaction, and Issued Card.
    
    Make sure to populate the Source System ID field in all the created records.