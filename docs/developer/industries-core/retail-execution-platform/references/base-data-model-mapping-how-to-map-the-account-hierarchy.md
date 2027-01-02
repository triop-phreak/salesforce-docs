---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ee7715320e7d65597dfd1498a22bd37d21beef1d8e0b293a93bbdf88bb7fdd1
title: How to Map the Account Hierarchy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-how-to-map-the-account-hierarchy.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-how-to-map-the-account-hierarchy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 004c03e45d3d366ea8a8f2951a66e4fc579b914abea4416a58211562d430cc1d
products:
  - Consumer Goods
---
# How to Map the Account Hierarchy

The Base Data Model builds the account hierarchy with the `ParentAccount` field on Account. The Consumer Goods Cloud Enhanced Platform Data Model builds the hierarchy with the Account Account Relation object instead.

1. Create an Account Account Relation record for each parent and child pair.
2. Set `AccountId` to the parent account.
3. Set `RelatedAccountId` to the child account.
4. Set `HierarchyType` to Parent.
5. Set `PartyRoleRelationId` to the Party Role Relation record that describes how the two accounts relate to each other.
