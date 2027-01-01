---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acf04680b6f6c22a3c9aa058c02d63d4a3d81d42b6e10d58b5b2ce403e50746d
title: Recall a Sent Offer with Withdraw Offer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_appexchange_withdraw_offer.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_appexchange_withdraw_offer.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b8d0badc46141b07226b328ff76737485670ca775c7ba1e7578c4ccda62bb93
description: Partners can now withdraw a private offer after sending it to a customer, but before the customer accepts or rejects it. Use Withdraw Offer when your pricing has changed, terms need updating, or an offer went to the wrong customer. When a partner withdraws an offer, the status changes to Withdrawn in both the partner org and the customer org, and the customer can’t act on it.
products:
  - Cross Cloud
release: "262"
---
# Recall a Sent Offer with Withdraw Offer

Partners can now withdraw a private offer after sending it to a customer, but before the customer accepts or rejects it. Use Withdraw Offer when your pricing has changed, terms need updating, or an offer went to the wrong customer. When a partner withdraws an offer, the status changes to Withdrawn in both the partner org and the customer org, and the customer can’t act on it.

**Where:** This change applies to partners using the Go-To-Market app.

**Why:** Withdraw Offer is available only when an offer is in Sent status. Partners can't withdraw a Draft offer or an offer that's already been accepted, rejected, voided, or expired. Offer withdrawal can't be reversed. To offer terms again, a partner must create a new offer.

**How:** From your org, open a sent offer and click **Withdraw Offer**. Confirm that you want to withdraw the offer. After you withdraw, the customer can’t accept or reject it. After the partner confirms, both the partner org and the customer org update to Withdrawn.