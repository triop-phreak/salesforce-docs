---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bebdc9a33604c0eeaeb88c379e4769a76b03d40d56211d420baa142ebc1741da
title: "Subagent: Check Number Inquiry Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_topic_chk_inquiry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_chk_inquiry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49dfb337afcb655ede909cadc5d221ea105e9417b41be03171e07bfde494475e
description: Enable the Agentforce agent to help customers select a financial account and inquire about the status, issue date, and clearing details of a specific check.
products:
  - Financial Services
release: "264"
---
# Subagent: Check Number Inquiry Request

Enable the Agentforce agent to help customers select a financial account and inquire about the status, issue date, and clearing details of a specific check.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119278e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119278e74 ">To configure check number inquiry request subagent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119278e74 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119278e74 ">To use check number inquiry request subagent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119278e74 ">
              <p>Financial Services Cloud Extension OR FSC Service</p>
              <p>AND</p>
              <p>Industry Service Excellence</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119278e74 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119278e74 ">Agentforce Service Agent User</td>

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

              <td class="slds-cell-wrap" style="vertical-align:top;">CheckNumberInquiryRequest</td>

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
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_check_details.htm&amp;language=en_US" target="_blank">Get Check Details</a>
                </p>
              </td>

            </tr>
          </tbody>
        </table>

## Examples of Utterances That Trigger This Subagent

- "What check numbers have cleared on my account recently?"
- “I need to verify if check 5678 has been cashed yet”

## Set Up Check Number Inquiry Request Subagent

Use these steps to set up the Check Number Inquiry Request subagent for Agentforce Banking Service Customer Assistance.

1. Create the named credentials for the subagent.
    
    The subagent uses named credentials to specify the secure endpoint URL and authentication credentials required to connect Salesforce to any external system.
    
    For this subagent, you must create the two named credentials: FSC\_retail\_savings\_integrations\_V1\_0\_0 and FSC\_retail\_current\_integrations\_V1\_0\_0
    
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
3. [Setup and Configure Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_setup.htm&language=en_US).