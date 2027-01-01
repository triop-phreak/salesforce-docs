---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d296d54a94eefa416d62a0d591bb3221e0af2aa5aac7f67f554f2df621d2cc9
title: Discover Relationship Intelligence with AI Relationship Research
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_airr_discover_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_airr_discover_relationship.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d25df83922d74fa7452b12cb332d1cf8d7f253273864cf52aee90acb1b00463
description: AI Relationship Research proactively identifies and analyzes the people and organizations connected to your Account, Contact, Lead, and Opportunity records. It searches across your CRM data, public web content, and Data 360 objects simultaneously, then displays the top eight prioritized connections as an interactive relationship graph directly on the record page. From the graph, you can create new Salesforce records from discovered entities, confirm suggested CRM matches, and pass relationship context to Agentforce for follow-up. Admins can configure which objects to research, which data sources to use, and which relationship types to prioritize.
products:
  - Cross Cloud
release: "262"
---
# Discover Relationship Intelligence with AI Relationship Research

AI Relationship Research proactively identifies and analyzes the people and organizations connected to your Account, Contact, Lead, and Opportunity records. It searches across your CRM data, public web content, and Data 360 objects simultaneously, then displays the top eight prioritized connections as an interactive relationship graph directly on the record page. From the graph, you can create new Salesforce records from discovered entities, confirm suggested CRM matches, and pass relationship context to Agentforce for follow-up. Admins can configure which objects to research, which data sources to use, and which relationship types to prioritize.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To use AI Relationship Research, your org needs an AI Relationship Research license, a provisioned Data 360 org, and Einstein Generative AI enabled. Assign the AI Relationship Research Admin permission set to admins who set up and configure the feature, and the AI Relationship Research User permission set to end users who generate and view relationship insights.

**How:** Admins complete setup before your users can generate insights. In Setup, admins prepare the org by provisioning Data 360, enabling Einstein Generative AI, and turning off data masking. After assigning permission sets, admins configure AI Relationship Research by selecting anchor objects, data sources, and relationship type priorities, then activate the configuration. Finally, admins add the AI Relationship Research component to Lightning Record Pages using Lightning App Builder and select the active configuration in the component properties. After the component is on the page, your users open a supported record and click Start Research to generate the relationship graph.

#### See Also

- [_Salesforce Help for AI Relationship Research_:](https://help.salesforce.com/s/articleView?id=xcloud.airr_ai_relationship_research.htm&language=en_US)