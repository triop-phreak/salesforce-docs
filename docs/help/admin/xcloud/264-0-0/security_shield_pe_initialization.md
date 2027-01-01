---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cc2cc9f41a7c71d1497d26d22ac029e02203af97c9793c962c097d95bb4cc66
title: HSM Initialization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_initialization.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_initialization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 194978845e0dd1c181fc5825487c3ea70baaea226c6c5e4e8aadf39a75bfbf9e
description: A Hardware Security Module (HSM) must be initialized before it’s used. For the primary HSM, initialization creates a primary HSM encryption key pair and a primary HSM signing key pair. For each regional HSM, initialization creates a regional HSM encryption key pair.
products:
  - Security
  - Cross Cloud
release: "264"
---
# HSM Initialization

A Hardware Security Module (HSM) must be initialized before it’s used. For the primary HSM, initialization creates a primary HSM encryption key pair and a primary HSM signing key pair. For each regional HSM, initialization creates a regional HSM encryption key pair.

The primary HSM public signing key is used to sign and verify each regional HSMs public encryption key. At the start of each release, the primary and regional HSM public encryption keys are used to separately encrypt a per-release primary wrapping key. In turn, this key is used to encrypt the remainder of the per-release secrets used to derive data encryption keys.

This way, each regional HSM is able to securely access the primary wrapping key for each release, which it uses to access the rest of the per-release secrets needed for key derivation. The private keys in each pair are accessible only inside their respective HSMs.