---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24e0845c120fba12890ccc6e8550c7002b24f7a4b27427a9637cc27b2dca55a7
title: Connect Salesforce Spiff for Commission Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_connect_comp_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_connect_comp_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac4e3400c0ff94fa5e9ed80fae8e52d5daba2a0c4116ecc77bb340dd40b8d97d
description: In a Sales Cloud org, turn on the Spiff Compensation Agent on the Spiff page in Salesforce Go, and finish the setup in Spiff. Spiff Compensation agent will be available in January 2027.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Connect Salesforce Spiff for Commission Questions

In a Sales Cloud org, turn on the Spiff Compensation Agent on the Spiff page in Salesforce Go, and finish the setup in Spiff. Spiff Compensation agent will be available in January 2027.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d10640e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10640e76 ">To turn on the Spiff Compensation Agent in a Sales Cloud
              org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10640e76 ">Salesforce admin access to the Spiff page in Salesforce
              Go</td>

          </tr>
        </tbody>
      </table>

Salesforce Foundations is required for the Spiff Compensation Agent. You can use Salesforce Foundations at no additional cost, and you agree to pay for the AI tokens that you use in Spiff. These steps describe how to set up the Spiff Compensation Agent. To use the Spiff Compensation Agent Template to create a custom agent, see [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&type=5&language=en_US).

1. In a Sales Cloud org, from **Setup**, go to the Spiff page in Salesforce Go.
2. Click **Setup**.
3. Under **Complete the Prerequisites**, click **Confirm** to acknowledge that the settings on this page apply only if you have Spiff licenses.
4. Verify that **Enable Einstein Generative AI** and **Enable the Agentforce Platform** are turned on.
5. Under **Turn on Spiff**, click **Turn on**.
6. Under **Complete the Required Steps**, click **Manage** next to **Assign Spiff Agent Access** and assign the required Spiff Agent Access permission set to users who see and use the Spiff Compensation Agent.
    
    Each of those users needs a Spiff Compensation Agent license.
7. Under **Unlock Advanced Functionality**, click **Open Spiff**.
8. Under **Enable Spiff AI**, select a Salesforce org to connect to.
    
    Spiff recommends that you connect the same org that imports users into Spiff. If no Salesforce orgs are currently connected, click **Add a new org** and connect a new org. See [Add a Salesforce Connector](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_add.htm&release=264.0.0&type=5 "To sync data from Salesforce with Salesforce Spiff, add a connector. You can set up connectors for up to five Salesforce orgs.") for more information.
9. Click **Establish Trust**.
10. Select the agent for the company.
    
    The list includes all agents available in the Salesforce org. Select **Compensation Agent**.
11. Click **Finish Setup**.