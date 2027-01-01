---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a4ff4bcc62bd27866984af54b4cd7cbbfca81cff136cb12f11a3fcea4648355
title: Create Related List Enrichments with Agentforce for Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_setup_with_agentforce_create_related_list_enrichments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_create_related_list_enrichments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a26d8f4fa62473e8a5003c98d808474697914dbc183c4edfab4ffd3afc62b579
description: Use Agentforce for Setup to create and review Related List Enrichments through a conversation instead of manual configuration. Describe the related list you want, and the agent asks for the details it needs and adds it to the record page for you.
products:
  - Cross Cloud
release: "264"
---
# Create Related List Enrichments with Agentforce for Setup

Use Agentforce for Setup to create and review Related List Enrichments through a conversation instead of manual configuration. Describe the related list you want, and the agent asks for the details it needs and adds it to the record page for you.

**Where:** This change applies to Data 360 Developer, Enterprise, Performance, and Unlimited editions.

**Why:** Manually configuring a related list — picking a source DMO and setting up the lookup field — required admins to know Setup's structure ahead of time. A conversational flow removes that learning curve, letting admins describe what they want in plain language and get a working related list without navigating the setup screens themselves.

**How:** In Agentforce for Setup, describe the related list you want to add to a record page, for example, a list of phone numbers on the Contact page. The agent asks any clarifying questions it needs, such as which DMO to use or which field to link on, then creates the related list and shows a confirmation card with the details.