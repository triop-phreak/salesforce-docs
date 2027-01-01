---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c437bf6d0e57e2b20f7b292c533c780dbf9a5c868ecc1bcfe46079f22ad11aa
title: Considerations for Assets with Backdated Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_considerations_for_assets_with_backdated_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_for_assets_with_backdated_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cddf85c2807a70a44ccd482cdf502f804481e15bab177b86a70196ca451b035
description: These considerations apply when you amend, renew, or cancel an asset with an effective date in the past.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Assets with Backdated Changes

These considerations apply when you amend, renew, or cancel an asset with an effective date in the past.

- You can't backdate a change to a date earlier than the asset's start date.
- Standard amendment, renewal, and cancellation orders require the current date or a future date as the effective date; past-dated orders, product swaps, and backdating start or end dates on ramped lines aren't supported. Renewing a contract or asset with a start date earlier than the asset's Lifecycle Start Date is blocked. When amending a contract with a future start date, set the amendment quote or order Start Date to match or follow the contract's start date.
- You can't backdate a change for an asset that has a future-dated cancel transaction.
- You can't amend a usage-based product when both a future-dated change and a backdated change exist.
- You can't reduce the quantity below the quantity available between the quote line item's start and end dates.