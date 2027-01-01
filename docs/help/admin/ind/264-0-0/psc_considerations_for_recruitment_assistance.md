---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2866a5064b63eadd2d8645083d500fb697b9331cdf8df760a62f060d77e8552
title: Considerations for Recruitment Assistance with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_considerations_for_recruitment_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_considerations_for_recruitment_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5feebac466d38dfa4d31655732fd31518fa13d8be3826bafb4d577fc7d09609c
description: Review these considerations before setting up the Recruitment FAQ Agent.
products:
  - Public Sector
release: "264"
---
# Considerations for Recruitment Assistance with Agentforce

Review these considerations before setting up the Recruitment FAQ Agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

- Scope Definition: This agent is designed to answer questions based strictly on the content found in provided policy manuals or uploaded documentation. While this commonly includes topics such as agency culture, hiring timelines, and mission statements, the agent is not connected to personal data sources and cannot provide personalized job recommendations or application status updates.
- AI Disclaimer: Users must be notified that they are interacting with an AI and that the output may need verification for accuracy.
- Data Privacy: Make sure that the policy manuals and documents uploaded to the Agentforce Data Library don't contain Personally Identifiable Information (PII) or sensitive unreleased data.
- Indexing Time: After uploading documents to the Data Library, the system requires time to index the content. The agent can't answer questions based on new documents until indexing is complete.
- Guest User Access: This agent is designed for unauthenticated guest users on your public portal. It answers generic questions and does not provide personalized job recommendations or application status updates, which require authenticated access.