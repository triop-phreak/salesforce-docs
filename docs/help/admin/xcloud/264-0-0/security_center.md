---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 829e0a287e0d98b7aa3a2a578d20413da6b64d11c79403dca74e3f03d30cec60
title: Take Charge of Your Security Goals with Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b624d854ae0a46b23eafde8c6403e984323e5202363ae550ca555b670446d56a
description: The Security Center app offers a single view of your security, privacy, and governance posture across all of your Salesforce orgs and tenants. Use the app to review up-to-date health check scores, access settings, and user and login metrics in one easy-to-read interface. When you know how your orgs and tenants are performing, you can shorten security review processes and limit risks. You can also get clear insights into how you're meeting your security goals and respond proactively when suspicious conditions arise. And during periods of growth or change, Security Center can help you monitor changes that touch sensitive customer data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Take Charge of Your Security Goals with Security Center

The Security Center app offers a single view of your security, privacy, and governance posture across all of your Salesforce orgs and tenants. Use the app to review up-to-date health check scores, access settings, and user and login metrics in one easy-to-read interface. When you know how your orgs and tenants are performing, you can shorten security review processes and limit risks. You can also get clear insights into how you're meeting your security goals and respond proactively when suspicious conditions arise. And during periods of growth or change, Security Center can help you monitor changes that touch sensitive customer data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

- **[Security Center Definitions](https://help.salesforce.com/s/articleView?id=xcloud.security_center_definitions.htm&release=264.0.0&type=5)**  
    Keep these terms in mind when working with Security Center.
- **[Enable Security Center Permissions](https://help.salesforce.com/s/articleView?id=xcloud.security_center_permissions.htm&release=264.0.0&type=5)**  
    To give new users access to Security Center in the app launcher, enable Security Center permissions. You can assign Security Center permissions from Profiles or Permission Sets in Setup.
- **[Designate a Parent Tenant in Security Center](https://help.salesforce.com/s/articleView?id=xcloud.security_center_connect_tenant.htm&release=264.0.0&type=5)**  
    To see security information for multiple tenants, designate a parent tenant to show data collected from that parent tenant and all connected child tenants. You can disconnect child tenants at any time. And you can group parent and child tenants based on their security policies or regulations.
- **[Security Center Data](https://help.salesforce.com/s/articleView?id=xcloud.security_center_view_data.htm&release=264.0.0&type=5)**  
    Security Center offers several ways to view your security settings and data. Summary and Category dashboards organize aggregate data and totals for quick scanning. Detail pages show metric-specific trends and details about changes made to security settings on specific days. Security Center stores data for 6 months. Because Security Center surfaces sensitive information, we recommend that you enable multi-factor authentication for all Security Center users.
- **[Create Alerts for Security Changes](https://help.salesforce.com/s/articleView?id=xcloud.security_center_create_alerts.htm&release=264.0.0&type=5)**  
    Create custom alerts to immediately learn about changes made to security settings that you care about. Alerts notify you by email or in the Salesforce app when a setting in your Security Center tenant exceeds a threshold that you set. Create as many alerts as you want so that you can stay informed of your tenant’s security posture.
- **[Define and Deploy Security Policies](https://help.salesforce.com/s/articleView?id=xcloud.security_center_deploy_policies.htm&release=264.0.0&type=5)**  
    You can define security-related policies and deploy them to the tenants that you choose. Use data gathered in Security Center to identify settings that matter most to you.
- **[Disconnect a Child Tenant from a Parent Tenant](https://help.salesforce.com/s/articleView?id=xcloud.security_center_disconnect.htm&release=264.0.0&type=5)**  
    Sometimes you want to view a child tenant's data in a different parent tenant or stop viewing metrics from a child tenant. You can disconnect a child tenant from a parent tenant at any time. Disconnected child tenant data is retained, and visible when the child tenant is reconnected to a parent tenant.
- **[Security Center Metrics](https://help.salesforce.com/s/articleView?id=xcloud.security_center_metrics_reference.htm&release=264.0.0&type=5)**  
    Security Center captures selected security, compliance, and governance metrics for all tenants.
- **[Classify Fields in Security Center](https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification.htm&release=264.0.0&type=5)**  
    Security Center’s Field Classification tool lets you assign and manage sensitivity level and other classifications for fields, individually or in bulk, across all objects in an org.
- **[Unify Security Data with Security Mesh](https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh.htm&release=264.0.0&type=5)**  
    Security Mesh simplifies your security operations by unifying security data from internal and external sources into a single format in Security Center. These security findings help you identify and respond to threats more effectively.
- **[Enhance Your Security Posture by Using Security Center with Agentforce (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.security_center_agentforce_actions.htm&release=264.0.0&type=5)**  
    Leverage the power of Agentforce to reduce alert fatigue and move quickly from security anomaly detection to guided remediation. Security Center with Agentforce, previously Agentforce for Security, is your AI-powered partner in investigating and resolving security incidents.
- **[Manage Security Investigations in Security Center](https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations.htm&release=264.0.0&type=5)**  
    Security Center gives you visibility and control over investigations for security detections—such as credential stuffing, login anomalies, or API anomalies—that occur within your organization. Remediation plans guide you to take action to contain and remediate threats. Need to test your plans, steps, and process? Generate a test threat detection event.
- **[Security Center Response Log](https://help.salesforce.com/s/articleView?id=xcloud.security_center_response_log.htm&release=264.0.0&type=5)**  
    The Security Center Response Log is a read-only list of automated threat containment actions that Salesforce Security performs on your organization's behalf. Use the log to quickly identify which threats are resolved and focus your attention where it's needed.