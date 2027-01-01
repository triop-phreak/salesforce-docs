---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a533997d3dfc1d3907ee3229c726646ca65bb7c814a18a788e80601f2ce7ba1a
title: New Connect REST APIs in AI Relationship Research
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_airr_ai_relationship_research_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_airr_ai_relationship_research_connect_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4714d4cc3a5eeb295699f90fdc8f85687ccaf908e3e2bfd90a7a385e06270aba
description: Learn more about the new resources available with AI Relationship Research.
products:
  - Cross Cloud
release: "262"
---
# New Connect REST APIs in AI Relationship Research

Learn more about the new resources available with AI Relationship Research.

Generate relationship insights for a Salesforce record

Make a POST request to the `/connect/relationship-research/insights` resource.

New request body: Generate Relationship Insights Input

New response body: Generate Relationship Insights

Retrieve relationship insights for a Salesforce record

Make a GET request to the `/connect/relationship-research/insights` resource.

New response body: Get Relationship Insights

Retrieve the status of a relationship insight generation job

Make a GET request to the `/connect/relationship-research/insights/jobs/jobId` resource.

New response body: Get Relationship Insights Job Status

Dismiss a relationship from a relationship insight

Make a POST request to the `/connect/relationship-research/insights/insightId/relationships/relationshipId/dismiss` resource.

New request body: Dismiss Relationship Input

New response body: Dismiss Relationship

Confirm or override the CRM record match associated with an object in a Relationship Research insight

Make a POST request to the `/connect/relationship-research/insights/insightId/entities/entityId/crm-match` resource.

New request body: Confirm CRM Match Input

New response body: Confirm CRM Match