---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e06cefcaa5c7b24b297423ede9d0676dd5d14ad5fc25a004723097ff30374e19
title: Encryption and Cryptography in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_encryption_and_cryptography.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_encryption_and_cryptography.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cf6b82b1967f0109a5cd22ee7b005a4e74abda89af9ebcf038159f26696c2e6
description: Salesforce B2C Commerce extends Salesforce-maintained cryptography libraries that enable you to safely encrypt, sign, and generate cryptographically strong tokens and secure random identifiers. Salesforce maintains industry standard compliance frameworks as noted on the B2C Commerce page on Salesforce’s Trust Compliance website.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Encryption and Cryptography in B2C Commerce

Salesforce B2C Commerce extends Salesforce-maintained cryptography libraries that enable you to safely encrypt, sign, and generate cryptographically strong tokens and secure random identifiers. Salesforce maintains industry standard compliance frameworks as noted on the B2C Commerce page on Salesforce’s Trust Compliance website.

As a best practice, implement cryptography whenever you store, process, or transmit sensitive data. For cardholder data, specifically Primary Account Number (PAN), use tokenization. Use APIs exposed in the B2C Commerce API to make this happen while maintaining compliance.

Here are the most commonly used classes within the `dw.crypto` API.

- Cipher: Access point to encryption and decryption with various algorithms
- Encoding: A service for different character encoding
- Secure Random: A cryptographically-secure random token generator implementation

To maintain industry standard compliance frameworks and avoid vulnerabilities, don’t implement custom encryption and cryptography methods. Use industry-accepted and tested cryptographic methods with strong keys. To protect PCI and other sensitive information, the B2C Commerce dw.crypto undergoes regular reviews. It also allows for maintenance and protection of keys via Business Manager, where necessary. To benefit from Salesforce’s PCI Data Security Standard (DSS) Attestation of Compliance encryption requirements, the B2C Commerce platform-provided encryption methodologies must be used to protect Primary Account Numbers (PANs or credit card numbers).