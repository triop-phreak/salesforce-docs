---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06a65c7cd97c763dec8b3c2b40813a86f69ed46d3755064122a7683ca578fe9
title: Limits on AuraEnabled Apex Classes in Agents
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-auraenabled/agent-auraenabled-limits.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-auraenabled-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22a434d8fecdc1d294449c1a4ff7746cf4d68cbdb905c9958e8254097d46e6d2
products:
  - Agentforce
---
# Limits on AuraEnabled Apex Classes in Agents

API Catalog limits apply to the use of AuraEnabled Apex classes in agents. See [View Apex APIs in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_bring_apex_apis_into.htm&type=5).

If you reach the limit for the number of active operations or objects, inactivate or delete unneeded operations in the APIs in the API Catalog.

Before inactivating or deleting an AuraEnabled API catalog registration, remove it from any agent action that's using it.
