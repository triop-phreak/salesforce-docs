---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ff6ec232c84ba9378746b104c513a758a3d8d1f0f85f7d924b9a6d2023089c2
title: Set Up IT Service Using Setup Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_sf_go_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_sf_go_bundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99fe1a736cb0240f855481464e1c1ed30f215c11bcb5c82dadda9a4dedd0a8b9
description: Salesforce Go provides a consolidated and accelerated setup experience to configure your IT Service environment. Instead of navigating through disconnected manual steps, the IT Service Solution card automates metadata installation, enables core features, and deploys sample data from a single interface.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up IT Service Using Setup Bundles

Salesforce Go provides a consolidated and accelerated setup experience to configure your IT Service environment. Instead of navigating through disconnected manual steps, the IT Service Solution card automates metadata installation, enables core features, and deploys sample data from a single interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

From the IT Service Solution card, you can choose between two installation paths tailored to your organizational needs.

- Standard Installation: Provision IT services in just a few clicks. Get standard features and pre-loaded sample data instantly, empowering your customers to resolve requests faster than ever. Included capabilities:
    - Report incidents and track problems
    - Manage change and release
    - Manage knowledge
    - Report issues from the self-service portal
    - Improve support with SLAs and assignment rules
    - Centralize IT infrastructure and configuration data with CMDB
    - Create and manage notifications of all important updates
- Custom Installation: Build your ideal IT environment. Select only the specific capabilities your company requires and deploy them via a guided, step-by-step interface. You can also include sample data with every capability you install.

Regardless of the path you choose, the solution automates the heavy lifting of your IT Service Management (ITSM) environment:

- Core ITSM objects: Automatically configures Incident, Problem, Change, and Release Management.
- Integrated CMDB: The Configuration Management Database (CMDB) is activated by default, providing immediate visibility into your IT asset landscape.
- SLA policies: Generates Service Level Agreement (SLA) policies the moment SLA Management is turned on, so you can monitor performance metrics and resolution trends for IT issues.
- Notification settings: Enables multichannel notifications for instant Slack and email alerts on critical updates.
- Assignment rule templates: Deploys preconfigured templates to route tickets to the correct teams without manual intervention.

The installer steps through staged capability groups, such as Incident and Problem, Knowledge, Incident Routing, IT Service, Change and Release, SLA and Notification, and CMDB. For each group, Salesforce Go turns on the underlying feature, verifies org readiness, installs the required metadata, and—when you opt in—installs sample data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Standard Installation already includes pre-loaded sample data so your team can explore Agentforce capabilities immediately. With Custom Installation, you can toggle sample data on or off for each capability you install.

- **[Deploy the Agentforce IT Service Solution](https://help.salesforce.com/s/articleView?id=service.it_srvcs_sf_go_cnfgr_bundles.htm&release=264.0.0&type=5)**  
    Quickly configure your org with essential IT services. The Agentforce IT Service Solution automates the deployment of core IT processes, SLA policies, assignment rule templates, notifications, and AI agents from a single guided experience.