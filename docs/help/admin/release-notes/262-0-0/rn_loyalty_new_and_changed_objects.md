---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0323023cda2ef8e8f41776e51d1c0a3bbf1fb4e800856b5e9a276ad1ad51384e
title: New and Changed Objects in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_loyalty_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_new_and_changed_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de86dafd463020f73c9d0d97f3ee930a51728fe12cba7a7f5c6d1ef2c3dac75f
description: Do more with the new and updated Loyalty Management objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects in Loyalty Management

Do more with the new and updated Loyalty Management objects.

Define activities that are eligible to reset points validity for currencies with the activity-based expiration model

Use the new LoyaltyProgramJournalType object.

Set an additional time frame beyond the standard expiration date to redeem or reinstate points

Use the new LoyaltyPgmCurrencyExtPrd object.

Identify how a transaction journal was created

Use the new CreationSourceType field on the existing TransactionJournal object.

Track the date and time of the last ledger used for a full or partial point redemption

Use the new LastRedeemedLedgerDateTime field on the existing LoyaltyMemberCurrency object.

Track the date when a loyalty program member performed the penultimate transaction

Use the new PreviousActivityDate field on the existing LoyaltyProgramMember object.