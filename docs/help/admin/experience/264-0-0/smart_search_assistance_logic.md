---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44d582c145849df2412ec74ad42037aace5e34b96751967da06f8b851760bbac
title: Smart Search Assistance Logic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/smart_search_assistance_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.smart_search_assistance_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfe3bd104fe7f30d16a7775ce390723af6a429815a46704018bd6b2e30da6c78
description: Learn how the Smart Search Assistance sub-agent uses semantic search and grounded AI to retrieve, summarize, and cite information while maintaining strict security for authenticated and guest users.
products:
  - Experiences
release: "264"
---
# Smart Search Assistance Logic

Learn how the Smart Search Assistance sub-agent uses semantic search and grounded AI to retrieve, summarize, and cite information while maintaining strict security for authenticated and guest users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

Smart Search Assistance is a specialized sub-agent that resolves informational queries by reading through your articles and data to provide a direct, natural language answer. It uses Actionable Smart Search to bridge the gap between finding information and starting a service request, such as a Unified Catalog flow.

To protect sensitive data, Salesforce restricts certain search reasoning tasks to the External Einstein Agent user license. However, the agent intelligently manages permissions based on the user type:

- Authenticated Users: The agent respects the user's specific CRM permissions and object access.

- Unauthenticated Guest Users: The tool runs in the context of the Bot user. To make sure citations link correctly for guests, Salesforce recommends aligning Bot user access with your Guest User profile permissions.

To make sure that summaries are accurate and citations are navigable, Experience Cloud sites support only Enterprise Knowledge Harmonized Data Model Objects (DMOs).

- Citation Integrity: If a search profile includes non-harmonized objects, the agent cannot resolve the citation, which may lead users to incorrect login pages.

- Direct Navigation: By mapping the Content ID (DCC ID), the agent makes it possible for users to navigate directly from a summary citation to the specific article detail page.