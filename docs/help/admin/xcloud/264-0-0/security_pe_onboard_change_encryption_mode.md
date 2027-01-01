---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6ffe6fe2cb8a4390ff7031190e658da05c286bde4935674fff3882a9a6067e5
title: Switch Between Probabilistic and Deterministic Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_onboard_change_encryption_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_change_encryption_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0a064878cdd591e332203b77df152011c8b7e16e0c11774b35ba88de3525c20
description: If you are already encrypting fields using the probabilistic encryption scheme, and have decided to switch one or more of them over to deterministic encryption you should consider your options and plan carefully.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Switch Between Probabilistic and Deterministic Encryption

If you are already encrypting fields using the probabilistic encryption scheme, and have decided to switch one or more of them over to deterministic encryption you should consider your options and plan carefully.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

To gain sorting and filtering on encrypted fields, you may decide to switch the encryption scheme from probabilistic to deterministic. Before you do this, consider switching over completely to Database Encryption. Database Encryption provides full sorting and filtering of all encrypted fields. See [Onboard Database Encryption after Enabling Field-Level Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_from_fle_to_dbe.htm&release=264.0.0&type=5 "If you have been using FLE, and have decided to take advantage of the benefits of Database Encryption, decide whether you still need to use FLE. Database Encryption will cover all standard and custom fields that you can configure with FLE without any issues with filtering and sorting.").

If Database Encryption isn't the solution you want, and you are considering moving some fields over to deterministic encryption, make sure you read the section [Filter Encrypted Data with Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deterministic_overview.htm&release=264.0.0&type=5 "By default, Shield Platform Encryption uses a probabilistic encryption scheme to encrypt data. Each bit of data is turned into a fully random ciphertext string every time it’s encrypted. Encryption doesn’t generally impact users who are authorized to view the data. The exceptions are when logic is executed in the database or when encrypted values are compared to a string or to each other. In these cases, because the data has been turned into random, patternless strings, filtering isn’t possible. For example, you might run a SOQL query in custom Apex code against the Contact object, where LastName = 'Smith'. If the LastName field is encrypted with probabilistic encryption, you can’t run the query. Deterministic encryption addresses this problem."). In addition, keep these things in mind to prepare for the migration:

- Sync your data beforehand. If you have recently rotated your keys, or enabled EKM, BYOK, or Cache-Only Keys, you should synchronize your data before switching. You can synchronize most encrypted data yourself from the Encryption Statistics page in Setup. If you need help with synchronizing your data for any type of content not listed in the instruction, you must create a case for the sync job.
- When you change an encryption scheme, Shield Platform Encryption first decrypts the field contents, and then encrypts it with the new scheme. This process is not immediate. Until the process is complete, you cannot change the scheme again.
- To support case-insensitive queries, Salesforce stores a lowercase duplicate of your data as a custom field in the database. These duplicates are necessary for case-insensitive queries, but they count against your total custom field count. For example, if you have 200 custom fields in your org, and you choose to encrypt one with case insensitive deterministic encryption, your custom field total is 201.
    
    When you convert a field from deterministic (case insensitive) to anything else, the duplicate custom field is removed from the database.

#### See Also

- [Filter Encrypted Data with Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deterministic.htm&release=264.0.0&type=5 "You can filter data that’s protected with Shield Platform Encryption using deterministic encryption. Your users can filter records in reports and list views, even when the underlying fields are encrypted. You can apply case-sensitive deterministic encryption or exact-match case-insensitive deterministic encryption to data on a field-by-field basis.")