---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4afb38e76fb288d50abc15fdc09b76502d95ff2ee640f7efecf9a04de898a87e
title: New and Changed Objects in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_new_and_changed_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17fb47b6f402dab4f1003f2168ba5212df107ca363493a2219bdacb6bbfaa4d3
description: Do more with the new and updated Loyalty Management objects.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects in Loyalty Management

Do more with the new and updated Loyalty Management objects.

## Changed Objects

Correlate loyalty ledger records with the originating process or external system

Use the new SourceIdentifier field on the existing LoyaltyLedger object.

Specify the expiration model for a loyalty program currency subtype

Use the new ExpiryModel field on the existing LoyaltyPgmCurrencySubtype object.

Specify the expiration period for a loyalty program currency subtype

Use the new ExpiryPeriod field on the existing LoyaltyPgmCurrencySubtype object.

Specify the expiration period unit for a loyalty program currency subtype

Use the new ExpiryPeriodUnit field on the existing LoyaltyPgmCurrencySubtype object.

Specify how expiration timing is handled for a redeemable loyalty program currency subtype

Use the new ExtendExpiration field on the existing LoyaltyPgmCurrencySubtype object.

Associate a loyalty ledger traceability record with its aggregated point expiration ledger record

Use the new LoyaltyAggrPointExprLedgerId field on the existing LoyaltyLedgerTraceability object.

Identify whether a loyalty aggregated point expiration ledger has subcurrencies with mixed expiration models

Use the new HasMixedExprModelSubcurrencies field on the existing LoyaltyAggrPointExprLedger object.

Identify the loyalty program currency subtype associated with a loyalty aggregated point expiration ledger

Use the new LoyaltyPgmCrcySubtypeId field on the existing LoyaltyAggrPointExprLedger object.

Specify the maximum duration after promotion enrollment to complete the qualifying activity and earn promotion rewards

Use the new ActivityCompletionDuration and the ActivityCompletionDurationUnit fields on the existing Promotion object.

Specify the start and end date and time within which a member must complete the activity to qualify for promotion rewards

Use the new ActivityStartDateTime and the ActivityCompletionDateTime fields on the existing PromotionPartyUsage object.