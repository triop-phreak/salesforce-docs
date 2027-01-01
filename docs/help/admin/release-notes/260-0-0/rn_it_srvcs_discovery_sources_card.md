---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7d94ddcc7cda2cc53d8d6d50a3f059709331ef9228b0259d81369823bdc49b4
title: Understand Asset Discovery Activity by Using the Discovery Sources Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_it_srvcs_discovery_sources_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_discovery_sources_card.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0a3fd4dc093e54ca8a4ca8ebb5f73814e87f92728b8e71d809eeb7cd74ad9b6
description: View and analyze asset discovery activity by using the Discovery Sources card in a Configuration Item (CI) record. Use audit fields to understand when a configuration item was first discovered, last updated, or rescanned by each discovery source. The Discovery card on the CI record also displays timestamps for agentless scans, agent scans, cloud connectors, and API-based integrations. The fields give you insights into asset freshness and help verify that discovery jobs are running as expected.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Understand Asset Discovery Activity by Using the Discovery Sources Card

View and analyze asset discovery activity by using the Discovery Sources card in a Configuration Item (CI) record. Use audit fields to understand when a configuration item was first discovered, last updated, or rescanned by each discovery source. The Discovery card on the CI record also displays timestamps for agentless scans, agent scans, cloud connectors, and API-based integrations. The fields give you insights into asset freshness and help verify that discovery jobs are running as expected.

**Where:** This feature is available in Lightning Experience in Unlimited, Enterprise, and Performance Editions with Agentforce IT Service where Discovery is enabled.

**Who:** Users must have the IT Service Configuration Item and IT Service Asset Discovery permissions.

**Why:** Discovery audit fields improve visibility into CMDB data quality. Teams can confirm when an asset was last scanned, identify stale records, and troubleshoot discovery coverage issues more quickly.

**How:** From the Salesforce CMDB & Service Graph app, go to **All Configuration Items** or **My Configuration Items** in the navigation pane. Open the required CI record and review the Discovery Sources card to see the audit fields.