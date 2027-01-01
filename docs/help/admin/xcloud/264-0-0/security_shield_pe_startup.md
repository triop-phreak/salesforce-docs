---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b66da2f37063b39dd4f02956acaf52e52b43d60609850e7edc06394a7c33ccef
title: Shield KMS Startup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_startup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_startup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23ba626400925a2b406c7feafd32d31b24a7851c3fb3180150b44bdb784626d4
description: When the regional Shield KMS starts up in a production environment, it accesses each release’s encrypted secrets stored in the regional KMS. It then stores them in the encrypted key cache in preparation for deriving data encryption keys.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Shield KMS Startup

When the regional Shield KMS starts up in a production environment, it accesses each release’s encrypted secrets stored in the regional KMS. It then stores them in the encrypted key cache in preparation for deriving data encryption keys.

![Shield KMS diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-product/images/pe_key_derivation_server_startup.png)

The process includes these steps.

1. The regional Shield KMS starts up.
2. After the basic Shield KMS processes run, the server notifies the local key broker service that it’s ready to accept key material.
3. The key broker service communicates with the Key Escrow server to request current release secrets.
4. The Key Escrow server gets the release secrets from the primary Shield KMS and securely passes them to the key broker service.
5. The key broker server writes the secrets into the regional Shield KMS.
6. The regional Shield KMS validates all the keys and secrets against their hashes and then stores them in the encrypted key cache. It’s then ready for encryption service.