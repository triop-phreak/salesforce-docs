---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18f6c802890a2729756368869b2a87632a623ac4ac46bc77242d3a209dd2a916
title: Plan and Prepare for your CMDB Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_plan_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_plan_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 414a88087deadd91c8cfcdbcf07143ecd8b30898137915da449b20ae2fd1ee79
description: Learn how to set up your Configuration Management Database (CMDB), assign the right permissions, and configure foundational settings to start using CMDB.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Plan and Prepare for your CMDB Implementation

Learn how to set up your Configuration Management Database (CMDB), assign the right permissions, and configure foundational settings to start using CMDB.

- **[Provision CMDB and Service Graph for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_provisioning.htm&release=264.0.0&type=5)**  
    Provision CMDB and Servicegraph to create the required CMDB environment and prepare your org for configuration. Provisioning creates a dedicated CMDB tenant and enables the required licenses, and services. Complete provisioning before configuring CMDB in Salesforce Go. Manual provisioning gives visibility into provisioning status and provides a clear recovery path if a previous attempt failed.
- **[Set Up CMDB Using Salesforce Go](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_salesforcego.htm&release=264.0.0&type=5)**  
    Swiftly set up your CMDB in just a few steps by using Salesforce Go. Use the guided setup experience to turn on the CMDB feature, discovery options, and configure data population rules. Reduce manual setup and unlock core CMDB functionalities with single activation flows.
- **[Permission Sets for CMDB](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_permission_sets.htm&release=264.0.0&type=5)**  
    The Configuration Management Database (CMDB) permission sets provide different levels of access. The number of permission set licenses in your Salesforce org depends on your license configuration and on how your solution is packaged. Permission set licenses entitle users to access features that aren’t included in their user licenses.
- **[Key Steps to Implement CMDB](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_setup_checklist.htm&release=264.0.0&type=5)**  
    Understand the key steps to implement Salesforce CMDB & Service Graph from start to finish. Learn how to define configuration item (CI) types, manage CIs, organize CI attributes, and build reliable relationships between components. Set up your CMDB with clarity and avoid common setup issues. Using this structured approach to maintain consistent records, improve visibility, and ensure accurate asset data across your IT environment.
- **[Create a Default Account for Discovered Configuration Items Without an Owner](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_asset_sync_create_default_account.htm&release=264.0.0&type=5)**  
    Capture details about configuration items (CIs) that don’t have owner information by creating a default account. All assets found during the discovery process must be related to an Account ID or Contact ID, so the default account acts as a placeholder for the unassigned assets. This account is only used to create new assets. If an asset exists and matches a rule, the system updates the existing asset fields.