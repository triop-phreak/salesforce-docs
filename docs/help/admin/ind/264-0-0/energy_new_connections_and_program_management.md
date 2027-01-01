---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bd8de58c9da66d75828616c83c3ee4b7ce55d83a3b3e68c41b98fd46863459c
title: New Connections and Program Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_new_connections_and_program_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_new_connections_and_program_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a08b24c89c33e82668e7b8ce27a4a8fa0cee7e436a57f71086b534de0dcef858
description: Manage the full lifecycle of new grid connection requests, from application intake through design, permitting, construction, and energization.
products:
  - Energy and Utilities
release: "264"
---
# New Connections and Program Management

Manage the full lifecycle of new grid connection requests, from application intake through design, permitting, construction, and energization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions with Energy &amp; Utilities - Growth</td></tr></tbody></table>

New Connections and Program Management extend the Salesforce Energy and Utilities application framework and the standard Milestones and Entitlements framework. It helps utility connection managers coordinate end-to-end connection processes while meeting regulatory timeframes and managing workload capacity.

New connections applications move through many stages, such as intake, site survey, design, permitting, construction, and closeout. Because these stages span different teams and regulatory deadlines, standard SLAs are often not enough. New Connection and Program Management closes those gaps by adding key capabilities on top of the native framework.

- Program-driven milestone assignment
- Flexible milestone ownership
- Have tasks for each milestone at various stages
- Visual progress tracking via the reusable Milestone Tracker component

The feature centers on the Individual Application record and the Milestone Tracker component. Together, they provide milestone-based tracking and SLA compliance management at every stage, giving internal utility staff and external customers visibility into progress and timelines. Because the feature stays aligned with the native framework, your configuration remains upgrade-safe.

Use New Connections and Program Management to:

- Receive and validate new connection applications for residential, commercial, or distributed generation interconnect requests.
- Generate milestone plans with SLA timers when applications are created.
- Track milestones and tasks through a visual table and Gantt chart components on the Individual Application page.
- Monitor SLA compliance with color-coded risk indicators (green for on track, yellow for at risk, red for breach imminent).
- Assign milestones and tasks to specific roles or teams through a configurable assignment table.
- Integrate with existing Clean Energy Program modules, such as Program Enrollment, Document Management, and Case Management.

- **[Key Terminology for New Connections and Program Management](https://help.salesforce.com/s/articleView?id=ind.energy_key_terminology_new_connections.htm&release=264.0.0&type=5)**  
    Browse through this collection of terms, key objects, and key concepts.
- **[New Connections and Program Management Components and Integrations](https://help.salesforce.com/s/articleView?id=ind.energy_new_connection_components_and_integrations.htm&release=264.0.0&type=5)**  
    New Connections and Program Management work with several Salesforce Platform capabilities.
- **[Milestone Tracking for New Connections](https://help.salesforce.com/s/articleView?id=ind.energy_milestone_tracking_for_new_connections.htm&release=264.0.0&type=5)**  
    Milestone tracking for New Connection Management helps your utility monitor the key stages of a service connection request directly on the individual application record. Milestones are tied to entitlement processes and service-level agreements (SLAs), so your team sees at a glance whether a connection is on schedule. This visibility keeps residential and commercial connections moving and helps you meet the timelines that customers and regulators expect.
- **[Set Up Milestone Tracking for New Connections](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_milestone_tracking_for_new_connections.htm&release=264.0.0&type=5)**  
    Set up milestone tracking so your team can track new service connections against SLA targets on the Individual Application record. As an admin, you provision licenses, enable the feature, grant access, configure entitlements, and add the Milestone Tracker to the record page. When you finish, your team sees milestone progress on each connection.