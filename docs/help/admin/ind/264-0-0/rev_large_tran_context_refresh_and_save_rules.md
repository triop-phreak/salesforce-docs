---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 193f0d2699a3ceebe3388bda42468a050dc54b2f4f6c4da113386f0a09e2715f
title: Context Refresh and Save Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_context_refresh_and_save_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_context_refresh_and_save_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f04c3b64521d230363f2a35baeb0aa70aef6bb1288c692d1d24019c81aa2f7b
description: Refresh the page after a stale-context error, after you convert a quote to a large deal, and after you save in Configurator or Browse Catalog.
products:
  - Revenue Cloud
release: "264"
---
# Context Refresh and Save Rules

Refresh the page after a stale-context error, after you convert a quote to a large deal, and after you save in Configurator or Browse Catalog.

- If save triggers that affect the context run after quote or order is saved, then the user will need to refresh the page in order to reload the context. This will be communicated via a stale context error.
- When a quote is first marked as large, context isn't hydrated for standard quotes, the user may need a hard refresh after flipping the transaction type to large for the Sales Transaction Line Editor (STLE) to start reading from the new context.
- When the Browse Catalog has transient changes, the user must save or discard before continuing to the Configurator.
- Saving on Configurator will close the Configurator and Product List Page, because the save needs to complete asynchronously before the user can continue.