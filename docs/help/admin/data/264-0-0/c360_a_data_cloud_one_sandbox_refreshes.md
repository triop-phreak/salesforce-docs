---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 574d20ae47874e57f5c91fe97c55c15f8efccadc568abad7082cb454fcecb6c7
title: Data Cloud One Companion Connections and Sandbox Refreshes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_sandbox_refreshes.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_sandbox_refreshes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7951f53ddfd35c920ae982bf7c212380e001285a325d1788289b69d9ff751913
description: When you refresh a sandbox org, Salesforce deletes the existing sandbox and creates a new sandbox with a new org ID. This process breaks any existing Data Cloud One companion connections. Restoring your multi-org development environment depends on whether you refresh home and companion sandboxes together or independently.
products:
  - Data 360
release: "264"
---
# Data Cloud One Companion Connections and Sandbox Refreshes

When you refresh a sandbox org, Salesforce deletes the existing sandbox and creates a new sandbox with a new org ID. This process breaks any existing Data Cloud One companion connections. Restoring your multi-org development environment depends on whether you refresh home and companion sandboxes together or independently.

Refreshing both the home and companion sandboxes at the same time is the recommended best practice. Simultaneous refreshes start both orgs in a clean state. This approach eliminates manual disconnection steps and prevents metadata drift errors.

There are 3 key refresh scenarios.

- Simultaneous home and companion refresh: This is the easiest approach and recommended best practice. Both orgs are refreshed together, which prevents metadata drift and manual cleanup.
- Independent companion refresh: Use when a coordinated refresh isn't feasible and only the companion sandbox requires a refresh. This scenario requires additional steps, but the impact is limited to the affected companion sandbox and its home sandbox.
- Independent home refresh: This is the most complex of the three scenarios. Before refreshing the home sandbox, you must disconnect all connected companion sandboxes. When the refresh is complete, reconnect the companion sandboxes.

- **[Refresh Both Home and Companion Sandboxes Simultaneously](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_refresh_both_sandboxes.htm&release=264.0.0&type=5)**  
    Refresh both your home org sandbox and companion org sandbox from production at the same time to start both orgs in a clean state and restore your Data Cloud One setup.
- **[Refresh a Companion Org Sandbox Independently](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_refresh_companion_sandbox.htm&release=264.0.0&type=5)**  
    If you refresh a companion org sandbox while the home org sandbox remains active, choose between two workflows to manage the Data Cloud One connection.
- **[Refresh a Home Org Sandbox Independently](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_refresh_home_sandbox.htm&release=264.0.0&type=5)**  
    If you refresh a home org sandbox without refreshing its connected companion sandboxes, disconnect the companion connections before starting the refresh to prevent broken metadata references. Reconnect the companion sandboxes after the home sandbox is reprovisioned.