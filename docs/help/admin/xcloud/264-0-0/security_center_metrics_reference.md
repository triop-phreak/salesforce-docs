---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93f693f2575b31a9ff07ef63ece9cfb59019107583f9cf7cce3cb75ce386704c
title: Security Center Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_metrics_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_metrics_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e319d21e1771c3ae7ee39ac7fed03659af9445de400d70115d238c586c0c405
description: Security Center captures selected security, compliance, and governance metrics for all tenants.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Security Center Metrics

Security Center captures selected security, compliance, and governance metrics for all tenants.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

## Agentforce Metrics

- AI Gateway Usages
- AI Prompt Injection
- Configured Agents
- MCP Servers

## Authentication Metrics

- External
- MFA & External
- MFA & OAuth
- MFA & Passwordless
- MFA & SSO
- MFA, Username, and Password
- OAuth
- Passwordless
- SSO
- Username & Password

## Configuration Metrics

- Connected Apps
- Certificates
- Encryption Policies
- External Client Apps
- License Usage
- Login IP Ranges
- Managed Packages
- Mobile Security Policies
- Security Health Check
- Security Health Check Baselines
- Transaction Security Policy
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note The Transaction Security Policy metric requires Event Log Objects to be enabled. See [Store and Query Log Data with Event Log Objects](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_event_log_objects.htm&type=5&language=en_US).
- Trusted IP Ranges
- Unmanaged Packages
- Unused Apps

## Permission Metrics

- API Only User Access
- Access Data Cloud Data Explorer
- Activate and Deactivate Flows
- Allows User Access Data Cloud
- Allows User Access Data Cloud Setup Menu
- Assign Permission Sets
- Author Apex
- Create, Edit, Delete, and Run Flows
- Customize Application
- Data Space Access
- Download AppExchange Packages
- Edit Marketing Consent Settings
- Edit Read Only Fields
- Enforce Enhanced Mobile App Security
- List Email Send
- Manage All Private Reports and Dashboards
- Manage Auth. Providers
- Manage Campaigns
- Manage Certificates
- Manage Connected Apps
- Manage Custom Permissions
- Manage Customer Users
- Manage Email Content
- Manage Encryption Keys
- Manage Flow
- Manage Health Check
- Manage IP Addresses
- Manage Internal Users
- Manage Login Access Policies
- Manage Password Policies
- Manage Profiles and Permission Sets
- Manage Roles
- Manage Security Center
- Manage Session Permission Set Activations
- Manage Sharing
- Manage SMS Messaging Setup
- Manage Users
- Mass Email
- Modify All Data
- Modify Data Classification
- Modify Metadata Through Metadata API Functions
- Modify Transaction Security Policies
- Password Never Expires
- Query All Files
- Reset Password
- Reset User Passwords and Unlock Users
- Send Email
- View All Custom Settings
- View All Data
- View All Users
- View Encrypted Data
- View Event Log Files
- View Security Center
- View Setup and Configuration
- Weekly Data Export

## Monitoring Metrics

- Threat Detection

## User and Profile Metrics

- Access Event Monitoring Analytics Templates & Apps
- Export Reports.
- Freeze Users
- Frozen Users
- Inactive (90 days)
- Inactive Privileged User Accounts
- Monitor Login History
- Never Logged In
- No MFA
- Retain Field History
- View Real-time Event Monitoring Data
- View Threat Detection Events

- **[Monitor Configured MCP Servers in Security Center (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.security_center_view_mcp_servers.htm&release=264.0.0&type=5)**  
    Monitor Model Context Protocol (MCP) servers configured across your organization's connected Salesforce tenants. Check risk scores, detect suspicious server URLs, and audit server-related activity, all from Security Center.
- **[Create Your Own Custom Metrics](https://help.salesforce.com/s/articleView?id=xcloud.security_center_custom_metrics.htm&release=264.0.0&type=5)**  
    Monitor vital data and bolster your organization's security posture by creating your own custom metrics that you can monitor from your Security Center dashboard.