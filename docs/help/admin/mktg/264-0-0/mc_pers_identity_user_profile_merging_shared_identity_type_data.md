---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a2e293ad2f336a6b9cafaa055eee58dea664876d7a0944e373807ad8426ccc5
title: Merge Using Shared Identity Type Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_identity_user_profile_merging_shared_identity_type_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_user_profile_merging_shared_identity_type_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 185011dcab4097cc069548545d1dabfd98c29f127743229713eb7e259e66afa5
description: Merge user profiles based on shared identity type data.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Merge Using Shared Identity Type Data

Merge user profiles based on shared identity type data.

You can create a Unified Customer Profile from multiple sources when there’s clear identity information in those sources, such as a customer ID or an email address. However, each user doesn’t always have a clear identifier for every interaction within each channel. Personalization uses specific identifiers, called identity types, to determine how to process web events, API events, and channel events to identify users from various sources.

Personalization merges user profiles based on shared identity type data. When the identity system receives events with populated identity types and attributes, Personalization determines whether the event is for a new or an existing user profile. Personalization assigns an event to an existing user profile when the event meets the following conditions:

- There’s at least one identity type with a uniqueness of **Identity Namespace**.
- The identity type matches the value for the same identity type in an existing user profile.