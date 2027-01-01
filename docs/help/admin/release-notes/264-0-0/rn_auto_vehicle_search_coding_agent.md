---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5e330fbe3aa0f70f0490e923da8ddc7222a4a12f3fd99a943ff338db3d952a6
title: Set Up Product and Vehicle Search with a Coding Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_vehicle_search_coding_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_vehicle_search_coding_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 425359081cb2ae71ef5c0b5475d4f64614c6cda127f9ecd957f6125eb9fadb42
description: Configure criteria-based vehicle search by describing the goal to a coding agent instead of configuring each piece in Setup. Vehicle search needs the feature turned on, a DPE, and a Lightning page before it returns records. The assistant enables Criteria-Based Search and Filter, clones and activates the data pipeline, and creates and places the search configuration. Product inventory search uses the inventory setup. After this setup, load data and run the data pipeline so search returns results.
products:
  - Cross Cloud
release: "264"
---
# Set Up Product and Vehicle Search with a Coding Agent

Configure criteria-based vehicle search by describing the goal to a coding agent instead of configuring each piece in Setup. Vehicle search needs the feature turned on, a DPE, and a Lightning page before it returns records. The assistant enables Criteria-Based Search and Filter, clones and activates the data pipeline, and creates and places the search configuration. Product inventory search uses the inventory setup. After this setup, load data and run the data pipeline so search returns results.

**Where:** This change applies to Automotive Cloud. The skill runs from an AI coding assistant, such as Claude Code or Agentforce Vibes, that connects to your org through the Salesforce Hosted MCP Server. Criteria-Based Search and Filter isn't available for Experience Cloud partner or customer users. For Salesforce Hosted MCP Server usage, see [http://sfdc.co/usage\_headless](http://sfdc.co/usage_headless).

**Who:** Salesforce admins with the Customize Application and Data Pipelines Base User permissions. The integration user that runs the data pipeline needs the same search permission sets.

**Why:**

Criteria-Based Search and Filter for vehicles depends on turning on the feature, a DPE, a search configuration, and a Lightning page before search returns any records. Product inventory search is a separate request that uses the inventory search and transfer setup.

- Confirm the required licenses, then enable the Automotive data pipeline and criteria-based search features and assign permissions.
- Provision the integration user, clone the data pipeline definition, assign the needed field permissions, and activate the pipeline.
- Create and activate the search configuration, including the search fields, display fields, and data-sync job.
- Place the search component on a Lightning page in the Automotive app and activate the page.

**How:** From an AI coding assistant connected to your org through the Salesforce Hosted MCP Server, ask to set up vehicle inventory search. For example: “Set up vehicle inventory search in this org.” The assistant enables the features, clones and activates the data pipeline, creates the search configuration, and places the search component. After setup, load your source data, including the associated location records, and run the data pipeline so search returns results instead of an empty list. To set up product inventory search, ask the assistant to set up inventory search and transfer.