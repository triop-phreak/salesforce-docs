---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e37ef7f9a96150b7d2f6ebe27a927c0d7de80b563738bf38a1cf29af0836d20
title: Manage Gifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gem_manage_gifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gem_manage_gifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 244adf78b284c463ff91cabf195c2af77acaaa411ebeffd0f2d5d60304f732a4
description: Review NPSP documentation about managing donation allocations and single and multiple payment donations.
products:
  - Nonprofit
release: "264"
---
# Manage Gifts

Review NPSP documentation about managing donation allocations and single and multiple payment donations.

Because GEM requires NPSP, you can use standard NPSP methods to create gifts or manage the details of existing gifts. For more information, check out this NPSP documentation.

- [Add a Single-Payment Donation](https://help.salesforce.com/s/articleview?id=sfdo.npsp_add_a_single-payment_donation.htm)
- [Manage Multiple-Payment Donations](https://help.salesforce.com/s/articleview?id=sfdo.npsp_manage_pledges.htm)
- [Create and Manage Donation Allocations](https://help.salesforce.com/s/articleview?id=sfdo.npsp_create_and_manage_donation_allocations.htm)

- **[Payment Allocations Sync Both Ways](https://help.salesforce.com/s/articleView?id=sfdo.gem_manage_gifts.htm&release=264.0.0&type=5)**  
    Learn how GEM syncs allocations between Payments and Opportunities.

## Payment Allocations Sync Both Ways

Learn how GEM syncs allocations between Payments and Opportunities.

GEM keeps Payment Allocations and Opportunity Allocations in sync. If you make a change in one location, GEM also updates the other. For example, if you change an Opportunity's GAU Allocations from a 50/50 split to a 60/40 split, the Payment Allocations for all unpaid Payments on that Opportunity are automatically changed to a 60/40 split.

If you change Payment Allocations first, however, the result is slightly different. Instead, Opportunity Allocations are updated to reflect the current state of all Payments for that Opportunity (excluding written off Payments). For example, let's say you created a $1000 gift, split into two equal Payments and two equal Allocations. That's two $500 Payments, each with two $250 Allocations. If you change the second Payment so that all $500 goes to a single Allocation, the Opportunity Allocations are updated to show $750/75% on one Allocation (the GAU's current allocation across all Payments) and $250/25% on the other.

Regardless of whether you change the Opportunity Allocations or the Payment Allocations, the resulting sync occurs only once, in one direction at a time. So don't worry; if you make a change to a specific Payment Allocation, that change doesn't sync back to the rest of your Payments!

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-gift_entry_manager-264-0-0-production-enus/2ebe3e30-9ec4-4a73-8808-325405373f8d/images/icon_important.png)

Important

These synchronized updates only affect Payments that aren't yet paid.

Also, deleting a Payment causes the Opportunity Allocations and Payment Allocations to fall out of sync. Because deletion doesn't trigger a sync, you must then use Manage Allocations to update the appropriate Allocations and force the sync.