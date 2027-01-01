---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e54e3b8e68222c9c696df36681873aecdd6f73ff163ffb2b9856acff345750e1
title: "Subagent: Check Number Inquiry"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_topic_chk_inquiry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_chk_inquiry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f63f6a1d84d4f9de756b680f038985df2edae530be2e41dffe14b7e0c6880765
description: Helps service reps resolve customer queries regarding the status, issue date, and processing details of an issued check.
products:
  - Financial Services
release: "264"
---
# Subagent: Check Number Inquiry

Helps service reps resolve customer queries regarding the status, issue date, and processing details of an issued check.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d279169e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d279169e71 ">To configure and use check number inquiry subagent for Financial Services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d279169e71 ">
              <p>Financial Services Cloud Extension OR FSC Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Banking Service Assistance</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d279169e71 ">To use Agentforce Employee Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d279169e71 ">Manage AI Agents and Manage Agentforce Employee Agents</td>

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

              <td class="slds-cell-wrap" style="vertical-align:top;">CheckNumberInquiry</td>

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
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_check_details.htm&amp;language=en_US" target="_blank">Get Check Details</a>
                </p>
              </td>

            </tr>
          </tbody>
        </table>

## Examples of Utterances That Trigger This Subagent

- "Can you guide me on how to inquire for a check"
- "I need to verify if check 5678 has been cashed yet"

## Set Up Check Number Inquiry Subagent

Use these steps to set up the Check Number Inquiry subagent for Agentforce Banking Service Employee Assistance.

1. Create the named credentials for the subagent.
    
    The subagent uses named credentials to specify the secure endpoint URL and authentication credentials required to connect Salesforce to any external system.
    
    For this subagent, you must create the two named credentials: FSC\_retail\_savings\_integrations\_V1\_0\_0 and FSC\_retail\_current\_integrations\_V1\_0\_0.
    
    For more information, see [Connect to MuleSoft and Create a Named Credential for the Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_mulesoft.htm&language=en_US).
2. Create an integration definition for the subagent.
    
    The subagent uses integration definitions that call the Connect API to fulfill a service request.
    
    1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
    2. Click **\+ New**.
    3. Select **Apex Defined** as the integration definition type.
    4. Enter FSC\_GetCheckDetails as the name and developer name of the definition.
    5. Find and select the `fscserviceprocess__FetchCheckDetails` Apex class.
    6. Confirm that the attribute values are FSC\_retail\_savings\_integrations\_V1\_0\_0, and FSC\_retail\_current\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
    7. Save and activate the integration definition.
3. [Setup and Configure Banking Service Employee Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_setup_parent.htm&language=en_US).