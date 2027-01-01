---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21c641e94535ff61e841d53abd5b76d7f7ef171c7759e7da7b43e7d2647297f3
title: Transaction Reversals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_transaction_reversals_622031.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_transaction_reversals_622031.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 045030a6653513973c49b22948e3ed06a4d582927888b986dc27fc7635aaf409
description: You can reverse transactions you make on insurance policies. Vlocity Insurance calculates the reversal and generates the transaction required to amend the policy.
products:
  - Insurance
release: "264"
---
# Transaction Reversals

You can reverse transactions you make on insurance policies. Vlocity Insurance calculates the reversal and generates the transaction required to amend the policy.

Here's what Vlocity Insurance does to reverse a transaction on a policy:

1. Looks for a policy snapshot. (When eligible transactions are created on a policy, the system creates this snapshot.)
2. Creates a new policy version based on the policy snapshot.
3. Sets the previous policy version's status to Reversed.

The transaction that's created to amend the policy includes the calculation for any applicable refund of premium, taxes, fees, and commissions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This feature works with the FSC Insurance Policy object model only.

The transactions you can reverse are:

- Sold policy
- Long-term endorsements
- Cancel policy

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You can't reverse short-term policy endorsements.

## Implement Transaction Reversals for Users

You can make it possible for your users to reverse transactions as follows;

- Add steps (and buttons or other controls to access those steps) to Modify Policy and Cancel policy OmniScripts
- Create specific OmniScripts to let users reverse sold policy, modify policy (endorsement), and cancel policy transactions

## Services that Work with Transaction Reversals

The `InsPolicyService` class services that create transactions store a snapshot of the state of the policy as an attachment. These services are:

- `InsPolicyService:createUpdatePolicy`
- `InsPolicyService:createPolicyVersion`
- `InsPolicyService:cancelPolicy`
- `InsPolicyService:createTransaction`