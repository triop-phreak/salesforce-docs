---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c6ab51b7c46fb8d32a39746871381fb679021a99fb06e75c2a56aa253a69a80
title: New and Changed Invocable Actions in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_loyalty_management_new_changed_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_management_new_changed_invocable_actions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5b323753e21adc7dafef6294fb1290ef8085fd1b73b0d049fc05b252badf80d
description: Use the new and updated invocable actions in Loyalty Management.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Invocable Actions in Loyalty Management

Use the new and updated invocable actions in Loyalty Management.

Restore expired points to a loyalty program member’s balance

Use the new reinstatePoints action.

## Changed Invocable Actions

Allows a custom date to be provided as input, which overrides the Tier Expiration Date on the Loyalty Member Tier record

Use the new CustomTierExpiryDate input field on the existing changeTier action.

Get the date until which a loyalty member’s current tier status remains valid

Use the new TierExpirationDate output field on the existing changeTier action.