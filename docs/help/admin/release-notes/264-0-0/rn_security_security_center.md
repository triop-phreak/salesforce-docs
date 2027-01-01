---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07b56f95bfb0d56624458dcd0da13927caf5188e83b9444e6963f0d9130ad83e
title: Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_security_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6c219a30e11b466d4c5c67118292cd8c02e8aa481222f2b5e1483eba047985f
description: With Security Center, easily identify sensitive or regulated data across all your objects and assign sensitivity levels, compliance categories, and data ownership with Field Classification. Track automated security responses on the Response Log. With Security Mesh, seamlessly bring together internal and external security data into an OCSF-compliant format. Track Model Context Protocol (MCP) servers across connected tenants to monitor risk scores and audit setup activity. Use the External Client Apps metric to monitor authentication settings, security policies, and usage data across connected tenants.
products:
  - Cross Cloud
release: "264"
---
# Security Center

With Security Center, easily identify sensitive or regulated data across all your objects and assign sensitivity levels, compliance categories, and data ownership with Field Classification. Track automated security responses on the Response Log. With Security Mesh, seamlessly bring together internal and external security data into an OCSF-compliant format. Track Model Context Protocol (MCP) servers across connected tenants to monitor risk scores and audit setup activity. Use the External Client Apps metric to monitor authentication settings, security policies, and usage data across connected tenants.

- **[Classify Fields by Sensitivity and Other Key Attributes in Security Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_classify_fields.htm&release=264.0.0&type=5)**  
    Assign and manage field classifications for fields across all objects in your connected orgs from Security Center. Classify fields individually or in bulk with sensitivity levels, compliance categories, data ownership, and more.
- **[Monitor and Remediate Security Threats with Security Investigations in Security Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_investigations.htm&release=264.0.0&type=5)**  
    Track and manage security detections, such as credential stuffing, login anomalies, and API anomalies, from first alert to remediation. Each investigation follows a remediation plan that guides you through the steps to contain and resolve the threat. To test your plans, steps, and process, you can generate a test threat detection event.
- **[Define Your Response to Security Investigations with Remediation Plans and Steps](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_investigations_remediation_plan_steps.htm&release=264.0.0&type=5)**  
    Security Investigations in Security Center comes with predefined remediation plans for detections such as credential stuffing, login anomalies, and session hijackings. Create versions of plans and steps, add or reorder steps, and activate the version that matches how your team responds to threats. You can run a test threat detection event to refine your plans and steps.
- **[Track Automated Security Responses in Security Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_center_response_log.htm&release=264.0.0&type=5)**  
    When Salesforce Security detects a threat, it automatically takes containment action on your behalf. The Response Log in Security Center shows each response in detail, including action type, status, target entity, and timestamps for the threat detection and the response. Because the log shows only completed actions, you can quickly distinguish resolved threats from items that still need your attention.
- **[Unify Security Data and View Insights with Security Mesh](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_security_mesh.htm&release=264.0.0&type=5)**  
    Security Mesh simplifies your security operations by unifying security data from internal and external sources into a single format in Security Center. These security findings help you identify and respond to threats more effectively.
- **[Monitor MCP Server Configurations in Security Center (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_mcp_servers.htm&release=264.0.0&type=5)**  
    Security Center includes an MCP Servers metric for monitoring configured Model Context Protocol (MCP) servers across your organization's connected Salesforce tenants. MCP servers are external integrations that connect Salesforce AI agents to external tools and data sources. Use the metric to check risk scores, detect suspicious server URLs, and audit who configured each server and when.
- **[Monitor External Client App Configurations in Security Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_external_client_apps_metric.htm&release=264.0.0&type=5)**  
    Security Center includes an External Client Apps metric for tracking external app configurations across your organization's connected Salesforce tenants. The metric provides detailed visibility into authentication and security policy settings—including authorization dates, granted scopes, and usage data—for each tenant where apps are installed. Alerts notify you when external client apps are added or removed.
- **[Monitor Inactive Privileged User Accounts in Security Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_inactive_privileged_users_metric.htm&release=264.0.0&type=5)**  
    Identify privileged user accounts that haven't been used recently across your org's connected Salesforce tenants. The Inactive Privileged Users metric in Security Center tracks users with the System Administrator profile who either haven't logged in for more than 90 days or have never logged in. Review these accounts to decide whether to remove or reduce these users' access. Set up an alert to get notified when a user account hits the inactive threshold.
- **[Monitor Unused Apps in Security Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_unused_apps_metric.htm&release=264.0.0&type=5)**  
    Identify connected apps and external client apps that haven't been used recently across your org's connected Salesforce tenants. Security Center's Unused Apps metric tracks connected apps and external client apps that haven't been used in more than 90 days, including apps with no recorded use. An unused app isn't necessarily disabled, so enabled apps can appear in the metric too. Review unused apps to determine whether they are still needed. Set up an alert to get notified when the number of unused apps changes.
- **[Security Mesh Has a New Location in Security Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_mesh_navigation.htm&release=264.0.0&type=5)**  
    Security Mesh is now under the Configuration tab in Security Center instead of on its own tab. You no longer need the legacy Security Mesh permissions, because Security Center-licensed orgs get Security Mesh automatically.