---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5af8fe467e28bf982f02a1269b05fa9815f1379dc05fbe496ede37da6cce51b
title: Unified Catalog Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/unified_catalog_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.unified_catalog_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fee15e36c4a01691e9d57e7ead4f384b9ad6b6064fbd968645af606abeac7a2c
description: Understand how the Agentforce Service agent leverages the Unified Catalog to surface service processes and request forms. This integration makes it possible for users to find and start intake forms through the natural language interface of your Experience Cloud site. results.
products:
  - Experiences
release: "264"
---
# Unified Catalog Integration

Understand how the Agentforce Service agent leverages the Unified Catalog to surface service processes and request forms. This integration makes it possible for users to find and start intake forms through the natural language interface of your Experience Cloud site. results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

Unified Catalog Integration is the link that allows the Agentforce Service agent to resolve user requests by initiating specific business processes. The Actionable Smart Search tool facilitates query resolution by identifying relevant service processes or Unified Catalog items. When a user asks a question that matches a defined process, the agent identifies the intent and connects the user to the appropriate intake form or screen flow. This allows users to complete requests without navigating through multiple pages of the Experience Cloud site.

To make sure that your site users can view and interact with catalog items, Salesforce admins must coordinate with the IT Service Management (ITSM) team to establish security and governance:

- Data Governance Policies: You must create policies that grant portal users access to the Unified Catalog. Without these policies, the search tool cannot retrieve catalog items, even if they match the user's intent.

- Role-Based Visibility: Because the Unified Catalog often contains sensitive request types, access is strictly governed by the user’s specific role and permissions.

Because the Unified Catalog often contains sensitive request types, access is strictly governed by the user's specific Role and permissions.

- Authenticated Users: Visibility is determined by the user's profile and the data governance policies attached to the Unified Catalog.

- Unauthenticated Guest Users: The Experience Cloud site does not show Unified Catalog actions or service processes to unauthenticated guest users. All catalog-driven actions require the user to log in to the site to ensure data security and proper request routing.

To make it possible for users to complete requests, you must host the Unified Catalog Intake Form component on a dedicated page within your Experience Cloud site. When the Agentforce Service agent identifies a matching catalog item, it directs the user to this component, where the conversational context is maintained to streamline the submission process.