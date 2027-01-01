---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 452ee922eb49779fd1497344552d6680825c2ce1a5c819967320115ed5c868c7
title: New Nonprofit Cloud for Fundraising Connect APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_npc_fr_new_nonprofit_cloud_for_fundraising_connect_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_fr_new_nonprofit_cloud_for_fundraising_connect_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed966ac4224a46a91e5e3fe1e9ddee5ef964397070b9eb6b36952f86d5b280fa
description: Make the most of the new connect APIs in Nonprofit Cloud for Fundraising.
products:
  - Education
release: "264"
---
# New Nonprofit Cloud for Fundraising Connect APIs

Make the most of the new connect APIs in Nonprofit Cloud for Fundraising.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-sfdo_release_notes_238_246-264-0-0-production-enus/091a5a7b-c926-4b19-9c99-9d95a1df8562/images/icon_note.png)

Note

This release is in preview. Features described in this document don't become generally available until the latest general availability date that Salesforce announces for this release. Before then, and where features are noted as beta, pilot, or developer preview, we can't guarantee general availability within any particular time frame or at all. Make your purchase decisions only on the basis of generally available products and features. Linked documentation might not include the new features or the links in these release notes might not work yet.

Retrieve the gift transaction designations for a gift transaction

Make a GET request to the new `/connect/fundraising/transaction/${_transactionId_}/designations` resource.

New response body: Gift Transaction Designation List

Retrieve the gift transactions for a gift commitment

Make GET request to the new `/connect/fundraising/donor/${_donorId_}/commitments` resource.

New response body: Gift Default Designation List

Retrieve the gift default designations for a campaign

Make a GET request to the new `/connect/fundraising/campaign/${_campaignId_}/default-designations` resource.

New response body: List of Gift Transactions that are matched with the donor's Gift Commitments

Retrieve the gift default designations for a gift commitment

Make a GET request to the new `/fundraising/commitment/{_id_}/default-designation` resource.

New response body: Gift Default Designation List

Retrieve the gift transactions for a gift commitment

Make a GET request to the new `/connect/fundraising/gift-commitments/{_commitmentId_}/gift-transactions` resource.

New response body: Gift Transaction List

Retrieve the gift transactions for a gift commitment schedule

Make a GET request to the new `/connect/fundraising/gift-commitment-schedules/{_scheduleId_}/gift-transactions` resource.

New response body: Gift Transaction List