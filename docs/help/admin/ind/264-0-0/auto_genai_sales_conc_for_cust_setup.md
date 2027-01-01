---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b459b18c8b2b85d21d24a97613a82665491735a393e3419a5af5103f3d9f225f
title: Set Up Agentforce for Automotive Sales Concierge for Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_sales_conc_for_cust_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4edd84d175aaa66ae697af42ebc70719b8f34721511e2d2fb9cb34268e572d2
description: Get your agent up and running. Prepare your Salesforce org, configure user permissions, install the Sales Concierge service process, and create the agent.
products:
  - Automotive
release: "264"
---
# Set Up Agentforce for Automotive Sales Concierge for Customers

Get your agent up and running. Prepare your Salesforce org, configure user permissions, install the Sales Concierge service process, and create the agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

- **[Prepare Your Org](https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_setup_prep_org.htm&release=264.0.0&type=5)**  
    Provision the required licenses, turn on Automotive settings, and create the dealer, vehicle, and catalog records that the agent uses.
- **[Configure User Permissions for Automotive Sales Concierge for Customers](https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_perms.htm&release=264.0.0&type=5)**  
    Assign permission sets to your Customer Community Plus users and admins, and grant the object permissions and field-level security that the agent's service process requires.
- **[Install the Sales Concierge Service Process Template](https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_install_svc_proc.htm&release=264.0.0&type=5)**  
    Activate the service process template from Unified Catalog, then copy its Product2 record ID. You replace placeholders in the Sales Concierge flows with this ID.
- **[Clone and Update Sales Concierge Flows](https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_clone_flows.htm&release=264.0.0&type=5)**  
    Replace the service process ID and header image URL placeholders in the flows, and configure the case-creation email. The cloned Get Request Type flow overrides the original.
- **[Create an Agent from the Automotive Sales Concierge for Customers Template](https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_create_agent.htm&release=264.0.0&type=5)**  
    Build an Agentforce Service agent with the CC Plus template, then add the Automotive Sales Concierge For CC Plus topic so logged-in customers can search vehicles and complete sales requests.