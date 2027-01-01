---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7360bfd68d7758183d8794c7378ac839ee8c0574b37f1b3cea1b2b1babb8c859
title: Considerations for Creating Activity-Based Currencies with Mixed-Expiration Subcurrencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_activity_mixed_expiration_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_activity_mixed_expiration_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e82f1cb000aec5499ab6f51935b292bd9678b796c47f5e029ab1a87fe849973d
description: Here are some considerations for currencies that use the Activity With Mixed Subcurrencies expiration model.
products:
  - Loyalty Management
release: "264"
---
# Considerations for Creating Activity-Based Currencies with Mixed-Expiration Subcurrencies

Here are some considerations for currencies that use the Activity With Mixed Subcurrencies expiration model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

- The currencies don't support negative balances. This restriction exists because negative balances are evaluated at the parent currency level, whereas this model relies only on subtypes for point transactions.
- The currencies use aggregate ledgers for tracing. See [Track Redemptions and Associated Accruals with Traceability](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_activity_mixed_expiration_track_redemptions_traceability.htm&release=264.0.0&type=5 "Trace consumed points to their originating source by using traceability loyalty ledger records. Traceability records map target debit ledgers to source Loyalty Aggregated Point Expiration Ledger records. If a single debit ledger consumes points from multiple aggregate ledgers, Loyalty Management creates a dedicated traceability record for each aggregate ledger from which points are consumed.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note The currencies don't support ledger tracing.

- You can't reinstate points for subcurrencies that use the fixed-duration expiration model.