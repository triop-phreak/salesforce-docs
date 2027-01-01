---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95cbdd4799a2ff0371be37e11fa94a1999a2b8b1b8bfc1d0a6963ec871e9ad0f
title: Onboard Field-Level Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_onboard_to_fle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_to_fle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2643d02656dca2a8f0942cc9a9a4f6e155b86b6a24862e3af09ad3c4bc0f634
description: FLE enables you to apply fine-grained encryption to standard and custom fields. You can use FLE with or without Database Encryption enabled.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Onboard Field-Level Encryption

FLE enables you to apply fine-grained encryption to standard and custom fields. You can use FLE with or without Database Encryption enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Prepare to use FLE

To prepare for Field-Level Encryption we recommend these steps:

- Perform a thorough security review to assess your current encryption status and plan your strategy.
- Read about [FLE](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_fle_about.htm&release=264.0.0&type=5 "With Field Level Encryption (FLE), you choose the specific fields that you want to protect with Shield Platform Encryption. You can encrypt standard and custom fields that are compatible with the Shield Platform Encryption service with key material that you control.") and [how to set it up](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_set_up_field_level_encryption.htm&release=264.0.0&type=5 "Set up and maintain your Field-Level Encryption (FLE) policy from the Encryption Settings page in Setup. As a Shield Platform Encryption feature, FLE supports custom fields in Lightning Experience, in Salesforce Classic, and in installed managed packages. Salesforce plans to retire Field-Level Encryption from the Setup UI in Winter ’27. For an improved experience, manage Field-Level Encryption from the Shield app instead.").
- Review the [Differences Between FLE and Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_diff_with_fle.htm&release=264.0.0&type=5 "While Database Encryption supports most Salesforce features, there are some differences in what it supports and what FLE supports.").
- Compare the [Differences Between Probabilistic and Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_probabilistic_deterministic_diffs.htm&release=264.0.0&type=5 "In Shield Platform Encryption, probabilistic encryption randomizes the ciphertext output each time the same plaintext is encrypted. This enhancing security by making patterns harder to discern but it also prevents filtering or exact-match searches on encrypted data. Conversely, deterministic encryption always produces the same ciphertext for a given plaintext. This allows for filtering, sorting, and equality comparisons on encrypted fields, but with a slight reduction in randomness compared to probabilistic encryption.").
- Read about [Background Sync](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_mass_encryption.htm&release=264.0.0&type=5 "Periodically, you change your encryption policy. Or you rotate your keys. To get the most protection out of your encryption strategy with Shield Platform Encryption, synchronize new and existing encrypted data under your most recent encryption policy and keys. You can do this yourself or ask Salesforce for help."). When you enable encryption on a field, new data is encrypted as it is created, but existing data must be synchronized for encryption.
- Plan to test your encryption field choices in a sandbox thoroughly before migrating it your production org.

## First Use of FLE

If Database Encryption is not enabled you can simply identify the fields you want to encrypt. You can configure multiple standard fields for probabilistic or deterministic encryption at one time. Custom fields you must configure one at a time. After you have configured all the fields you plan to encrypt, run a background encryption sync to encrypt data already in those fields.

## Add FLE after Enabling Database Encryption

Database Encryption encrypts the entire transactional database. This includes all fields, and any small files that are contained within the database. If Database Encryption is enabled, you can still encrypt standard and custom fields separately using FLE.

- If FLE is enabled on a standard or custom field, FLE encryption happens before Database Encryption. This affects the filtering and sorting for that field, as described in [Encryption Tradeoffs](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_general.htm&release=264.0.0&type=5 "These considerations apply to all data that you encrypt by using Shield Platform Encryption.").
- For fields that you must keep on FLE even after Database Encryption is enabled, you can perform a no-operation or cosmetic change to the entity. This will trigger an encrypted write to the transactional database for all entities of that type. (In fact you can use this technique to trigger an encrypted write to any field, whether it is using FLE or not.)

## Removing Encryption from a Field

You can turn encryption off at any time. The field content is gradually decrypted across the org.

## Changing the Encryption Scheme

You can change the encryption scheme for a field in these ways

- probabilistic to deterministic (case sensitive)
- probabilistic to deterministic (case insensitive)
- deterministic (case sensitive) to probabilistic
- deterministic (case insensitive) to probabilistic
- deterministic (case sensitive) to deterministic (case insensitive)
- deterministic (case insensitive) to deterministic (case sensitive)

Check out [Switch Between Probabilistic and Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_change_encryption_mode.htm&release=264.0.0&type=5 "If you are already encrypting fields using the probabilistic encryption scheme, and have decided to switch one or more of them over to deterministic encryption you should consider your options and plan carefully.") for full details on changing the encryption scheme.

- **[Switch Between Probabilistic and Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_change_encryption_mode.htm&release=264.0.0&type=5)**  
    If you are already encrypting fields using the probabilistic encryption scheme, and have decided to switch one or more of them over to deterministic encryption you should consider your options and plan carefully.
- **[Considerations for Using Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deterministic_considerations.htm&release=264.0.0&type=5)**  
    These considerations apply to data encrypted with Shield Platform Encryption’s deterministic encryption scheme. Some considerations manifest differently depending on whether data is encrypted with the case-sensitive or case-insensitive deterministic encryption scheme.