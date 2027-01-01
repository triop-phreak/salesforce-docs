---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af97b0442e871d41182253ac02f670a7da45ccc60fb3596b0c848fa79629fb0f
title: Trigger Flows with Third-Party Connector Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_mfi_get_more_ways_to_trigger_flows_with_third_party_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mfi_get_more_ways_to_trigger_flows_with_third_party_connectors.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33149f941222bcf52b41682e737bb622c17306597afc1f0f5f9f27c5fb1ee59f
description: Use third-party connector triggers only in External System Change-Triggered flows to poll for matching data and process changes for specific connectors. The triggers check the external system for matching data and process the changes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Trigger Flows with Third-Party Connector Triggers

Use third-party connector triggers only in External System Change-Triggered flows to poll for matching data and process changes for specific connectors. The triggers check the external system for matching data and process the changes.

**Where:** This change applies to Salesforce Classic and Lightning Experience in Professional (with API access add-on), Performance, Enterprise, Unlimited editions with the MuleSoft for Flow: Integration add-on license and Agentforce 1 editions. Verify Agentforce 1 edition feature availability with your account executive.

**Who:** To manage MuleSoft for Flow: Integration connections, you need the Manage Integration Connections permission. For full access to flow types and features in Flow Builder—including Einstein and Agentforce for Flow—the Manage Flow permission is required. To create and edit External System Change-Triggered flows in the Automation app regardless of sharing settings, you need Manage Flow, or the Create or Edit Flows and View Flows and View All Non-Admin Flows permissions. To create and edit these flows when they are owned by or shared with you, you need the Create or Edit Flows and View Flows permissions. To use MuleSoft for Flow: Integration templates, you need the Create or Edit Flows or View Flows permission. Non-admins also need the App Framework Manage Template permission to use these templates.

**Why:** These third-party connectors have new triggers.

- Google Calendar
- Jamf Pro
- HubSpot
- Microsoft Outlook
- QuickBooks Online

**How:** Use new third-party connector triggers in External System Change-Triggered flows.