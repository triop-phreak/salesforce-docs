---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52c6d65e08f1ddb587499043af135e6262d277be6eaf94403afa3ddd22d75650
title: Flow Marketing Cloud Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_marketing_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e10a4498d600d07134e0f847d881f85fb8b40307feb5ffd718d4021271e68bf
description: Trigger order confirmation flows directly with a REST API to send transactional messages in seconds instead of minutes. Read, create, update, and delete Marketing Object records with standard Flow record elements. Copy an audience flow without disrupting live campaigns. Predict the best conversion outcome for each audience member with Personalize Paths. Prevent duplicate email sends with contact point de-duplication.
products:
  - Cross Cloud
release: "264"
---
# Flow Marketing Cloud Updates

Trigger order confirmation flows directly with a REST API to send transactional messages in seconds instead of minutes. Read, create, update, and delete Marketing Object records with standard Flow record elements. Copy an audience flow without disrupting live campaigns. Predict the best conversion outcome for each audience member with Personalize Paths. Prevent duplicate email sends with contact point de-duplication.

- **[Trigger Flows Faster on Order Events with a REST API](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mktg_cloud_order_confirmation_api.htm&release=264.0.0&type=5)**  
    Send transactional messages faster by calling a REST API that starts the flow directly. The new Order Return, Order Shipment, and Order Status Change events in the Event Library accept API calls with order data. Flows process order events in approximately 3 seconds instead of 7–10 minutes.
- **[Manage Marketing Object Records Directly in Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_objects.htm&release=264.0.0&type=5)**  
    Use standard Flow record elements to read, create, update, and delete Marketing Object records. Build orchestration logic that manages personalization data directly in your flows.
- **[Copy an Audience Flow Without Disrupting Live Campaigns](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_copy_audience_flow_264.htm&release=264.0.0&type=5)**  
    Save an audience flow as a copy. Choose whether to duplicate associated emails, SMS, WhatsApp, and RCS messages or link to the originals. You can also copy segments and list trigger definitions, giving each duplicate flow an independent starting point. Previously, duplicating a flow reused the same assets, so edits to the copy could inadvertently alter live campaigns.
- **[Personalize Paths to Predict the Best Conversion Outcome](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mktg_cloud_personalize_paths_264.htm&release=264.0.0&type=5)**  
    Use Personalize Paths to send each audience member record down the path most likely to drive your desired conversion outcome. Path selection uses machine learning to continuously predict which path performs best for each person, improving over time.
- **[Source Audience Flows Directly from Data 360 Data Model Objects](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_dmo_audience_flows.htm&release=264.0.0&type=5)**  
    Use any data model object (DMO) that includes a reference to an Individual as the source for a scheduled audience flow. Previously, the only way to reach an audience shaped by DMO data was to build a segment or an activation. To reference fields from a related DMO in message content or flow logic, configure a Data Lookup resource. A Data Lookup is a named query against a foreign-key-linked DMO, available throughout the flow.
- **[Prevent Duplicate Email Sends with Contact Point Deduplication in Flow](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mktg_cloud_dedupe_contact_points.htm&release=264.0.0&type=5)**  
    A flow checks for duplicate contact points before each Send Email Message action in batch-based flow types. Each email address receives only 1 message within a time frame that you specify. Deduplication includes a lookback window that you control, so Flow still catches contact points that arrive on different schedules.
- **[Route Activation-Triggered Flows by How Audience Records Change](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_delta_type.htm&release=264.0.0&type=5)**  
    In the Decision element, use the Delta Type field on the `$ActivationData` variable to branch an activation-triggered flow based on how an audience record changed since the last activation refresh. For example, send added records down one path and updated records down another.
- **[Skip Unchanged Records in Activation-Triggered Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_incremental_refresh.htm&release=264.0.0&type=5)**  
    Activation-triggered flows now follow the incremental refresh setting specified in the activation. The flow skips unchanged records and processes only records that were added or updated since the last refresh. Previously, activation-triggered flows always processed all added, existing, and updated records regardless of the refresh type.

#### See Also

- [Manage Marketing Object Records Directly in Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_objects.htm&release=264.0.0&type=5 "Use standard Flow record elements to read, create, update, and delete Marketing Object records. Build orchestration logic that manages personalization data directly in your flows.")
- [Compare Versions of Data 360 and Agentforce Marketing Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_version_comparison_additional_types_264.htm&release=264.0.0&type=5 "Flow Version Comparison supports Data 360-triggered flows and Agentforce Marketing flow types. Agentforce Marketing flow types include segment-triggered, automation event-triggered, and API event-triggered flows. Version comparison also works across all audience sources in segment-triggered flows and shows changes in both table and canvas views.")