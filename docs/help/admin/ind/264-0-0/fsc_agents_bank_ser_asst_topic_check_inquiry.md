---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c35b029b1157f12481ac3dbaf7527eb2ba4c22a12c2f13bddc6d983db512daa
title: "Subagent: Check Number Inquiry Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_bank_ser_asst_topic_check_inquiry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_bank_ser_asst_topic_check_inquiry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12dbb9b8e57c596464e6922fc8910ed20f087452bdb29fe48a7def4e44b231b5
description: Enable the Agentforce agent to help customers select a financial account and inquire about the status, issue date, and clearing details of a specific check.
products:
  - Financial Services
release: "264"
---
# Subagent: Check Number Inquiry Request

Enable the Agentforce agent to help customers select a financial account and inquire about the status, issue date, and clearing details of a specific check.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d363227e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d363227e67 ">To configure check number inquiry request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d363227e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p>Omnistudio Admin</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Context Service Admin</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d363227e67 ">To use check number inquiry request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d363227e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d363227e67 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d363227e67 ">
            <p style="margin-bottom:0;">Agentforce Service Agent User</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">CheckNumberInquiryRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_check_details.htm&amp;language=en_US" target="_blank">Get Check Details</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_set_verfd_con_bankng_ser_asst.htm&amp;language=en_US" target="_blank">Set Contact Id for Service Representative Agent
                  on Messaging Session</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Check Number Inquiry Request Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Check Number Inquiry Request Service Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Set Up Check Number Inquiry Request Subagent

Use these steps to set up the Check Number Inquiry Request subagent for Agentforce Banking Service Assistant.

1. Create the named credentials for the subagent. The subagent uses named credentials to specify the secure endpoint URL and authentication credentials required to connect Salesforce to any external system. For this subagent, you must create two named credentials: `FSC_retail_savings_integrations_V1_0_0` and `FSC_retail_current_integrations_V1_0_0`. For more information, see Connect to MuleSoft and Create a Named Credential for the Service Process.
2. Create an integration definition for the subagent. The subagent uses integration definitions that call the Connect API to fulfill a service request.
3. From Setup, in the Quick Find box, enter `Integration Definitions`, and then select **Integration Definitions**.
4. Click **New**.
5. Select **Apex Defined** as the integration definition type.
6. Enter `FSC_GetCheckDetails` as the name and developer name of the definition.
7. Find and select the `fscserviceprocess__FetchCheckDetails` Apex class.
8. Confirm that the attribute values are `FSC_retail_savings_integrations_V1_0_0` and `FSC_retail_current_integrations_V1_0_0`. The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
9. Save and activate the integration definition.
10. [Setup and Configure Banking Service Assistant](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_setup.htm&release=264.0.0&type=5 "Automate routine banking services for customer service reps using AI Assistance with conversational capabilities. Use the Banking Service Assistant template to take quick action on service process requests, helping new or less experienced service reps become productive more quickly.").

## Examples of Utterances That Trigger This Subagent

- "What check numbers have cleared on my account recently?"
- "I need to verify if check 5678 has been cashed yet"