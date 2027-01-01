---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab3a7c252a292f7e0b09c0485662ab8591651663bcbd2637b0bf935b172ecf8e
title: Additional Salesforce Security Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_specialized_solutions_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_specialized_solutions_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e303615865b75ee8730bb2abcd86deb28bd363f1a65560ac93a1830e06ceef5
description: Salesforce offers other security products and features that address more complex security and compliance requirements. Use these features for more advanced or stringent data handling and residency, monitoring, and security scenarios. These solutions, some available at an additional cost, work in partnership with the security tools available to every admin.
products:
  - Security
release: "264"
---
# Additional Salesforce Security Customizations

Salesforce offers other security products and features that address more complex security and compliance requirements. Use these features for more advanced or stringent data handling and residency, monitoring, and security scenarios. These solutions, some available at an additional cost, work in partnership with the security tools available to every admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edition and license requirements vary by feature. For more specific edition requirements, see each feature's documentation.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Each of these products and features has its own detailed documentation. When you're ready to get started with any of them, see [Configure Specialized Security Solutions](https://help.salesforce.com/s/articleView?id=xcloud.security_overview.htm&type=5&language=en_US) in Salesforce Help.

## Activations

[Activations](https://help.salesforce.com/s/articleView?id=xcloud.security_activation_about.htm&type=5&language=en_US) tracks information about the devices and browsers from which your users verify their identity. When a user logs in from a new device or browser, Salesforce prompts them to confirm their identity. Activations add a layer of security beyond their basic username and password usage. Review verified login IP addresses and client browsers on the Activations page in Setup.

## Salesforce Shield

[Salesforce Shield](https://help.salesforce.com/s/articleView?id=xcloud.shield.htm&type=5&language=en_US) is a suite of four products that builds enterprise-grade security, compliance, and governance into your Salesforce apps. Shield products work alongside the rest of Salesforce and are available through Setup or the Shield app. The Shield app is a central hub for your Shield services and includes shortcuts to your configurations in Setup. Setup assistants guide you through each product and insights such as usage metrics, data trends, and job statuses.

- [Data Detect](https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect.htm&type=5&language=en_US) finds and classifies sensitive data across your org and Data 360 by using native Salesforce technology. Because your data never leaves the platform, there's no need for third-party services or data transfers. Align data with sensitivity levels and categories, then act to protect what matters most.
- [Event Monitoring](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_overview.htm&type=5&language=en_US) tracks detailed performance, security, and usage data across your Salesforce apps. See who's accessing critical business data, when, and from where, then build policies that proactively keep data secure. Machine learning surfaces information about potential threats. Bring Event Monitoring data into tools such as CRM Analytics, Splunk, or New Relic for deeper analysis. Then use Platform Event-Triggered Flows and Transaction Security Policies to define and monitor security policy enforcement in near real-time.
- [Field Audit Trail](https://help.salesforce.com/s/articleView?id=xcloud.field_audit_trail.htm&type=5&language=en_US) preserves the state and value of your data at any point in time. Control your data retention strategy for regulatory compliance, internal auditing, and forensic investigations. Building on top of Field History Tracking, Field Audit Trail expands how much data you can retain.
- [Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&type=5&language=en_US) natively encrypts data at rest, including individual fields, the transactional database, and Data 360, with data store-specific keys. You can generate and store key material outside Salesforce for full control over your key lifecycle. When you encrypt your most sensitive data, you manage your security and compliance posture and address privacy policies, regulatory requirements, and contractual obligations.

## Security Center

[Security Center](https://help.salesforce.com/s/articleView?id=xcloud.security_center.htm&type=5&language=en_US) shows your security, privacy, and governance posture across all your Salesforce orgs and tenants. It surfaces data across more security metrics data than Security Center Essentials. See health check scores, access settings, and user and login metrics and trends. Use Security Center to spot risks faster, shorten security review cycles, and respond to suspicious activity before it becomes a problem. Security Center with Agentforce streamlines and organizes incident and security data so that you can track and respond to incidents faster with guided remediations.

## Private Connect

[Private Connect](https://help.salesforce.com/s/articleView?id=xcloud.private_connect_overview.htm&type=5&language=en_US) creates a fully managed, private network connection between your Salesforce org and your Amazon Web Services (AWS) Virtual Private Cloud (VPC). Route cross-cloud traffic through this private connection instead of the public internet to reduce your exposure to external security threats.

## Frontdoor.jsp

[Frontdoor.jsp](https://help.salesforce.com/s/articleView?id=xcloud.security_frontdoorjsp.htm&type=5&language=en_US) bridges an existing web session into Salesforce from a custom web interface, such as a Salesforce site. Use Frontdoor.jsp to connect users to Salesforce by using their existing session ID and server URL without requiring a separate login. These bridges are useful for custom portals or web apps that integrate with your org.