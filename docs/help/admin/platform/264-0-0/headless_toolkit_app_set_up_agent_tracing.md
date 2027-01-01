---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f643a7bc9aabf79f2c6fdeeda8b5d447d05136e452e5b82062a3921a9ffe96
title: Set Up Agent Tracing (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_set_up_agent_tracing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_set_up_agent_tracing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b0ab40734d615fb9cfa676add9a81cb436b784cba85eaa3ac5c65a38df14917
description: The Headless Toolkit includes access to everything that you need for Agent Tracing. These features provide access to Agentforce and headless agent telemetry.
products:
  - Salesforce Platform
release: "264"
---
# Set Up Agent Tracing (Beta)

The Headless Toolkit includes access to everything that you need for Agent Tracing. These features provide access to Agentforce and headless agent telemetry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

Before you can track agent activity, verify you've been assigned the View Agent Observability user permission. With the user permission assigned, turn on agent tracing:

1. In Setup, use the Quick Find box to search for and select Agent Observability.
2. Under Turn On Agent Observability, click the toggle to turn on tracing spans.

Agent Tracing (Beta) stores trace and span data in your default Data Cloud data space. Your data model provisions in a few minutes, and data collection begins right after. Collection can take up to 30 minutes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note If Agent Tracing fails to turn on, check that Data Cloud is enabled and provisioned.