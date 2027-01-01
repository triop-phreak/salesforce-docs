---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7964433b6db185d893845418c835e51e00696e8cb4efaa5e15db840552505bd0
title: Unify Security Data with Security Mesh
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_security_mesh.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36b5fb42e7338075d91e9947ee86c2dba63ff93a428e8f8de22cdfef07602430
description: Security Mesh simplifies your security operations by unifying security data from internal and external sources into a single format in Security Center. These security findings help you identify and respond to threats more effectively.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Unify Security Data with Security Mesh

Security Mesh simplifies your security operations by unifying security data from internal and external sources into a single format in Security Center. These security findings help you identify and respond to threats more effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center license and Data 360</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Monitoring data usage requires the Event Monitoring add-on subscription.</td></tr></tbody></table>

Security Mesh uses Data 360 (formerly Data Cloud) to ingest and standardize security data in an Open Cybersecurity Schema Framework (OCSF)-compliant format. By bringing in and mapping security data, Security Mesh provides advanced security assessment and risk intelligence. It displays pre-built insights to streamline security analysis.

![Data Flow diagram showing connections between signal definitions and security event categories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_security_mesh_insights.png)

- **[Set Up the Security Mesh Environment](https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_environment.htm&release=264.0.0&type=5)**  
    Select the data space and workspace that store your Security Mesh data and analytical assets. This process creates the infrastructure for your security visualizations. Complete this one-time task the first time that you access Security Mesh.
- **[Set Up the Security Mesh Signal Definitions](https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_definitions.htm&release=264.0.0&type=5)**  
    To specify the pipelines that send security-related data to Security Mesh, configure signal definitions. This step initiates the automated background tasks that ingest and standardize your data.
- **[Manage Security Mesh Webhook Signal Definitions](https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_webhook.htm&release=264.0.0&type=5)**  
    For signal types that use a built-in webhook, manage the webhook connection by enabling or disabling data ingestion, rotating the API key, or updating the API header.
- **[Update Security Mesh Environment Settings](https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_update.htm&release=264.0.0&type=5)**  
    Change the daily data refresh schedule for your Security Mesh environment, or manually apply an update.
- **[Security Mesh FAQs](https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_faq.htm&release=264.0.0&type=5)**  
    Find answers to common questions about setting up and using Security Mesh.