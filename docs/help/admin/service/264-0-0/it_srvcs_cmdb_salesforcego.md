---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfb06f9f15cd2541254f4d0d72ba22635b9766e9274de4f1ab2829f09c891f5b
title: Set Up CMDB Using Salesforce Go
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_salesforcego.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_salesforcego.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cf1842b7c0c94a6e9a9d2eb85498154c33a886fed273ed028b4aeb21e2b7e13
description: Swiftly set up your CMDB in just a few steps by using Salesforce Go. Use the guided setup experience to turn on the CMDB feature, discovery options, and configure data population rules. Reduce manual setup and unlock core CMDB functionalities with single activation flows.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up CMDB Using Salesforce Go

Swiftly set up your CMDB in just a few steps by using Salesforce Go. Use the guided setup experience to turn on the CMDB feature, discovery options, and configure data population rules. Reduce manual setup and unlock core CMDB functionalities with single activation flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

To set up and access the CMDB Analytics dashboard, assign atleast these permissions to the required users:

- IT Service Configuration Item and Asset Discovery Manager. For more information on CMDB related permissions, see [Permission Sets for CMDB](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_permission_sets.htm&release=264.0.0&type=5 "The Configuration Management Database (CMDB) permission sets provide different levels of access. The number of permission set licenses in your Salesforce org depends on your license configuration and on how your solution is packaged. Permission set licenses entitle users to access features that aren’t included in their user licenses.").
- Tableau Next Limited Consumer. For more information on Tableau related permissions, see [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5&language=en_US).
- Data Cloud User. For more information on Data 360 related permissions, see [Data 360 Standard Permission Sets.](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US)

1. From Setup, click **Salesforce Go**.
2. Search for and select **Configuration Management Database (CMDB)**.
3. Click **Get Started**.
4. Select **Turn On Configuration Management Database (CMDB)**.
5. Under Set Up the Basics, complete the steps.
    
    Use the checkboxes to help you track your progress.
    
    1. For Define Base CMDB Configuration, click **Go to CMDB Administration**.
    2. Create configuration item (CI) types, set attributes, and establish relationships.
    3. Turn on **Auto Copy of CIs to IT Service**.
        
        Configuration item details are populated in related IT service records, such as incident, problem, or change.
    4. For Set Up Auto Discovery of Assets, click **Go to Feature Page**.
    5. Set up scan targets and configure asset discovery to bring in configuration items.
6. If you want to retrieve CMDB information through natural language conversations, create a CMDB agent .
    
    A CMDB agent can answer questions about CIs, CI relationships, dependencies, and other CMDB data by using the CMDB actions available in Agentforce. For more information , see [Create an Agent from an Agentforce Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) and [AI Actions for CMDB Management](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_fulfiller_cmdbmgmnt.htm&type=5&language=en_US).
7. Under **Unlock Advanced Functionality**, configure asset creation and CI linking settings.
    
    These settings identify and link assets to discovered CIs. If the system doesn’t find a match, it creates an asset.
    
    1. Select **Turn On CI-to-Asset Creation and Linking**.
    2. Configure a [Default Asset Owner Account](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_asset_sync_create_default_account.htm&release=264.0.0&type=5 "Capture details about configuration items (CIs) that don’t have owner information by creating a default account. All assets found during the discovery process must be related to an Account ID or Contact ID, so the default account acts as a placeholder for the unassigned assets. This account is only used to create new assets. If an asset exists and matches a rule, the system updates the existing asset fields.") to provide a placeholder account for unassigned assets found during discovery.
8. Under **Unlock Advanced Functionality**, set up the Configuration Management Insights Dashboard.
    
    You can monitor your IT environment's composition and track ongoing operational trends using this dashboard. For more information, see [Configuration Management Insights Dashboard](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_insights_dashboard.htm&release=264.0.0&type=5 "Monitor configuration item (CI) trends and analyze operational insights across your IT environment by using the Configuration Management Insights dashboard. Track CI metrics such as incident volume, CI status, and business criticality to identify high-impact infrastructure areas and prioritize troubleshooting efforts.").
    
    1. For Connect Your Data Sources to Data Cloud, click **Learn More in Help**.
        
        You can configure the required Data Cloud connections for the CMDB analytics dashboard. For more information, see [Set Up Data 360 for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_data_cloud_setup.htm&type=5&language=en_US).
    2. For Ingest CMDB Data from Data Sources, click **Manage Data Space**.
        
        You can select the required data space and save your changes.
    3. For Deploy Data Kit, deploy the required CMDB dashboard data kit components.
        
        The deployment creates the required data streams, data model objects, and mappings for CMDB analytics. For more information, see [IT Service Data Kit](https://help.salesforce.com/s/articleView?id=service.it_srvcs_data_cloud_data_kit.htm&type=5&language=en_US).
    4. For Install CMDB Dashboard App, click **Install**.
        
        Review the details and complete the installation in the confirmation window.
    5. For Verify CMDB Dashboard App Installation, click **Go to Verify Install Status**.
        
        You can review the installation progress in App Install History.

After completing CMDB setup, create CI types, define attributes, and import CI data. For more information, see [Key Steps to Implement CMDB](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_setup_checklist.htm&release=264.0.0&type=5 "Understand the key steps to implement Salesforce CMDB & Service Graph from start to finish. Learn how to define configuration item (CI) types, manage CIs, organize CI attributes, and build reliable relationships between components. Set up your CMDB with clarity and avoid common setup issues. Using this structured approach to maintain consistent records, improve visibility, and ensure accurate asset data across your IT environment.").