---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f9d250699a796223a2cf9d575498b8f6ac3146e53c0ac7b12f3c9be981782b8
title: Encryption and Compliance for Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_encryption_and_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_encryption_and_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b993d5d87e9f9d4d4170124e451d76d46721874c5cee2afe8fe44885df946a4b
description: Learn how to strike a balance between encryption limits, Salesforce functionality, and compliance requirements. Give your users the power to interact with data in a meaningful way while staying Federal Information Processing Standard (FIPS) compliant.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Encryption and Compliance for Government Cloud

Learn how to strike a balance between encryption limits, Salesforce functionality, and compliance requirements. Give your users the power to interact with data in a meaningful way while staying Federal Information Processing Standard (FIPS) compliant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Salesforce Shield is a trio of security tools that builds extra levels of trust, compliance, and governance into your business-critical apps. It includes Salesforce Shield Platform Encryption, Event Monitoring, and Field Audit Trail. Salesforce Shield provides an additional layer of data protection with Government Cloud.

Salesforce gives you control over what fields and files you encrypt. Shield Platform Encryption uses strong, probabilistic encryption by default on data stored at rest. Shield Platform Encryption uses the FIPS-validated Advanced Encryption Standard (AES) with 256-bit keys that use cipher block chain (CBC) mode and random initialization vector.

## Data Encryption Versus Functionality

Encrypting data at rest can be difficult when you’re trying to preserve Salesforce functionality. To improve Salesforce functionality while encrypting data at rest, use a static initialization vector instead of a random initialization vector. Static initialization vector, also known as deterministic encryption, isn’t FIPS-validated.

If you have concerns or questions after you review your Salesforce configuration, work with a partner or Salesforce Customer Support. Together you can assess the risk of deterministic encryption and, if applicable, the functional impact of switching to probabilistic encryption.

#### See Also

- [Salesforce Shield](https://help.salesforce.com/s/articleView?id=sf.salesforce_shield.htmamp;type=5&language=en_US)
- [Filter Encrypted Data with Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deterministic.htm&type=5&language=en_US)
- [Considerations for Using Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deterministic_considerations.htm&type=5&language=en_US)