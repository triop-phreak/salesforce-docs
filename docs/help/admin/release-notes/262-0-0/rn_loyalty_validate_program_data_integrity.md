---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98b7a9af3dff767e4b855dcf8940cc1518d6dd28b3e34612d6d9e9133a116c14
title: Validate Loyalty Program Data Integrity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_loyalty_validate_program_data_integrity.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_validate_program_data_integrity.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c741e77e8a30c31478a438a3bda1b3a9ac6f8ad42a73bd87767da1b1b6ed6c8f
description: Identify discrepancies in your imported data by running prebuilt Data Processing Engine definitions. Use the definitions to validate member point balances and loyalty ledger traceability records for redeemable points with a fixed-duration expiry model.
products:
  - Cross Cloud
release: "262"
---
# Validate Loyalty Program Data Integrity

Identify discrepancies in your imported data by running prebuilt Data Processing Engine definitions. Use the definitions to validate member point balances and loyalty ledger traceability records for redeemable points with a fixed-duration expiry model.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.

**Why:** The Validate Loyalty Traceability Ledgers definition checks whether:

- The total consumed points in trace ledgers exceed the available points.
- Points were debited after expiration.
- The calculated point balance doesn't match the current point balance.
- The points in the debit ledgers and trace ledgers don't match.

The Validate Member Currency Balances for Loyalty Programs definition checks whether the sum of the member current and escrow balances doesn't match the ledger or aggregated totals.

**How:** Clone and run the Validate Member Currency Balances for Loyalty Programs and the Validate Loyalty Traceability Ledgers definitions.

#### See Also

- [_Salesforce Help_: Validate Loyalty Program Data Integrity After Import](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_validate_loyalty_program_data_integrity.htm&language=en_US)