---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac51dac24a6118bc51e2f9fe2a7b6924b8bb305b610cb35bb0ff10696bc2aa93
title: New and Changed Invocable Actions in Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_invocable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aee8e3e31ed2a745f504ba185136330da2bfa32e9994f552746537157cdd40e2
description: Use the new invocable actions in Life Sciences.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Invocable Actions in Life Sciences

Use the new invocable actions in Life Sciences.

Clone Activity Plan records and associate them with specified territories.

Use the new cloneActvtyPlanTerritories action.

Evaluate whether the running user has a specified access check (user permission).

Use the new evaluateAccess action.

Retrieve the PricebookEntry IDs for products that a user is authorized to use for a given account and territories.

Use the new getQualifiedProducts action.

Set default attributes on document recipients for a specified quote document based on its attached Lightning flexipage layout.

Use the new setLsQuoteDocumentDefaults action.

Synchronize Quote sharing with Account sharing by querying AccountShare records for the specified quote account and upserting the corresponding QuoteShare records.

Use the new shareQuoteBasedOnAccount action.

#### See Also

- [_Salesforce Developer Guide:_ Life Sciences Cloud Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/lifesciences_invocable_actions_parent.htm)