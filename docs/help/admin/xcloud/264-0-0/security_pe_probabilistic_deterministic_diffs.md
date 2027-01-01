---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be1dd86f55afa094a7d0a342d270ab9c2e88fe0530541e7ea7b59980c090536c
title: Differences Between Probabilistic and Deterministic Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_probabilistic_deterministic_diffs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_probabilistic_deterministic_diffs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f1f309f853ceba681e2aeb65938315cca3d7635a61c27fc0b36497a581fc18c
description: In Shield Platform Encryption, probabilistic encryption randomizes the ciphertext output each time the same plaintext is encrypted. This enhancing security by making patterns harder to discern but it also prevents filtering or exact-match searches on encrypted data. Conversely, deterministic encryption always produces the same ciphertext for a given plaintext. This allows for filtering, sorting, and equality comparisons on encrypted fields, but with a slight reduction in randomness compared to probabilistic encryption.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Differences Between Probabilistic and Deterministic Encryption

In Shield Platform Encryption, probabilistic encryption randomizes the ciphertext output each time the same plaintext is encrypted. This enhancing security by making patterns harder to discern but it also prevents filtering or exact-match searches on encrypted data. Conversely, deterministic encryption always produces the same ciphertext for a given plaintext. This allows for filtering, sorting, and equality comparisons on encrypted fields, but with a slight reduction in randomness compared to probabilistic encryption.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

While deterministic encryption offers the benefit of better searching and filtering on encrypted data, it comes with specific functional limitations and should be carefully considered based on the sensitivity of the data and how it needs to be used within Salesforce. Salesforce recommends probabilistic encryption as the default and more secure option when filtering or exact matches are not a requirement.

Read these pages to learn more about deterministic encryption tradeoffs:

- [Encryption Trade-Offs](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_general.htm&release=264.0.0&type=5 "These considerations apply to all data that you encrypt by using Shield Platform Encryption.")
- [Filter Encrypted Data with the Deterministic Encryption Scheme](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deterministic.htm&release=264.0.0&type=5 "You can filter data that’s protected with Shield Platform Encryption using deterministic encryption. Your users can filter records in reports and list views, even when the underlying fields are encrypted. You can apply case-sensitive deterministic encryption or exact-match case-insensitive deterministic encryption to data on a field-by-field basis.")