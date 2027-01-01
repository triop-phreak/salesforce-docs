---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 510ae0cac0544ddfd8abb942ef22bdd078df6cae579061fabb3c8e916d0aa39f
title: Set Up Agentforce for Industries Sales Concierge for Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_ind_sales_conc_for_cust_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ee1981edcdffc8a5308ca98e03b2d652cb46da700a9812e28fef318c47e76ab
description: Get your agent up and running. Prepare your Salesforce org, configure user permissions, install the Sales Concierge service process, and create the agent.
products:
  - Manufacturing
release: "264"
---
# Set Up Agentforce for Industries Sales Concierge for Customers

Get your agent up and running. Prepare your Salesforce org, configure user permissions, install the Sales Concierge service process, and create the agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with the Agentforce for Manufacturing add-on or included
              in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for
              Manufacturing add-on to access the action.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Prepare Your Org](https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_setup_prep_org.htm&release=264.0.0&type=5)**  
    Provision the required licenses, turn on settings, and create the records that the agent uses.
- **[Configure User Permissions for Industries Sales Concierge for Customers](https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_perms.htm&release=264.0.0&type=5)**  
    Assign permission sets to your Customer Community Plus users and admins, and grant the object permissions and field-level security that the agent’s service process requires.
- **[Install the Sales Concierge Service Process Template](https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_install_svc_proc.htm&release=264.0.0&type=5)**  
    Activate the service process template from Unified Catalog, then copy its Product2 record ID. You replace placeholders in the Sales Concierge flows with this ID.
- **[Clone and Update Sales Concierge Flows](https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_clone_flows.htm&release=264.0.0&type=5)**  
    Replace the service process ID and header image URL placeholders in the flows, and configure the case-creation email. The cloned Get Request Type flow overrides the original.
- **[Create an Agent from the Industries Sales Concierge for Customers Template](https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_create_agent.htm&release=264.0.0&type=5)**  
    Build an Agentforce Service agent with the Customer Community Plus template, then add the Industries Sales Concierge For Customer Community Plus sub agent so logged-in customers can search vehicles and complete sales requests.