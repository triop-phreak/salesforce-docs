---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fef2e0da16a877f3203bf174e7ce778e0ac433c6c58ee9cf86d70e78f6e5f86
title: Per-Release Secret Generation and Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_secret_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_secret_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f9c0628497a4d95a231712a7aa49d0062ba9eed66e34079cb77c72ab8b1a94f
description: At the start of each release, a Salesforce cryptographic security officer conducts a High Assurance Virtual Ceremony (HAVC) to generate the per-release secrets and keys. Once created, the secrets are sent to the regional Shield KMSs.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Per-Release Secret Generation and Export

At the start of each release, a Salesforce cryptographic security officer conducts a High Assurance Virtual Ceremony (HAVC) to generate the per-release secrets and keys. Once created, the secrets are sent to the regional Shield KMSs.

![Per-release secret generation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-product/images/pe_per_release_secret_generation.png)

1. During the HAVC, the primary HSM generates these secrets.
    - KDF seed
    - KDF salt
    - Tenant wrapping key (TWK)Each secret is stored on the primary KMS.
2. A key escrow server receives requests from regional key brokers for the KDF Seed, KDF Salt, and Tenant Wrapping Key.
3. The regional Shield KSMs generates random byte data through its HSM) and sends it to the key escrow server.
4. The key escrow server retrieves the secrets from the primary Shield KMS and returns them to the key brokers.
5. The key brokers install the secrets onto the regional Shield KMSs.

After all the secrets are in the regional Shield KMSs, they’re used for encryption services to tenant orgs in the region.

For definitions of each secret and key, refer to the [Keys and Secrets](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_glossary.htm&release=264.0.0&type=5 "Shield Platform Encryption uses a hierarchy of secrets, key materials, and fragments to ensure the highest encryption service.") section.