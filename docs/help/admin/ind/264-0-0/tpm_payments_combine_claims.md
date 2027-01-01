---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 062da15720317a49d2de2ccc7100029916f67639592a386a7ad9969db25e6f8b
title: Combining and Linking Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_payments_combine_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_payments_combine_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6c043262357fd8f8a705d7a6d2b42f1e3b2eb0feab1306c4e2e51034e96177e
description: Combine claims that share a planning anchor into a parent-child record, then link additional matching claims to that parent.
products:
  - Consumer Goods
release: "264"
---
# Combining and Linking Claims

Combine claims that share a planning anchor into a parent-child record, then link additional matching claims to that parent.

Many imported claims are deductions and are related to a common planning anchor. If at least two claims have the same planning anchor, then combine these claims for easy handling.

When you combine claims, the system creates a parent claim record that’s related to all selected (child) claims. You can see these records in the Child Claims related list of the parent claim.

After claims are combined, the system changes the family status of the selected claims from Orphan to Adopted and locks the child claims. After you combine multiple claims and a parent claim is created, link to the parent claim the other claims that have the same planning anchor as the parent claim.

- **[Combine Claims](https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_combine.htm&release=264.0.0&type=5)**  
    To help resolvers, such as account managers, resolve claims at one go, combine claims.
- **[Link Claims](https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_link.htm&release=264.0.0&type=5)**  
    Link a claim to a valid parent claim with a matching planning anchor so calculations and resolution happen at the parent level.
- **[Unlink Claims](https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_unlink.htm&release=264.0.0&type=5)**  
    When claims are linked, the child claims are locked. To unlock a child claim, unlink the claim from the parent claim.