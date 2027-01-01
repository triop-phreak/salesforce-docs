---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b6515df73900cad3d2822413f32c9fbbf31bbeb3e76cf0bf9a0716d89b659fb
title: Secure Secret Material Generation via HSM and Primary Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_secure_material_gen.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_secure_material_gen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d17e17111e31de292af2fe717981661deea636a748be4faad9c53f1ff3496e5
description: Your data may be encrypted, but unless your encryption keys are generated and stored securely, your data is still vulnerable. Salesforce uses a highly secure and traceable process for generating its primary keys and your tenant secrets. New primary keys are generated regularly, and all key material is securely stored in key management servers.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Secure Secret Material Generation via HSM and Primary Keys

Your data may be encrypted, but unless your encryption keys are generated and stored securely, your data is still vulnerable. Salesforce uses a highly secure and traceable process for generating its primary keys and your tenant secrets. New primary keys are generated regularly, and all key material is securely stored in key management servers.

This section details the processes Salesforce uses to generate and manage encryption keys and secrets. It explains how hardware security modules (HSMs) are initialized to create the foundation for key pairs. The content further describes the "High Assurance Virtual Ceremony" (HAVC) used to create per-release secrets, and how these secrets are then distributed to regional key management servers (KMSs). You'll also learn about the on-demand generation of customer-controlled tenant secrets and how this process works within the overall encryption architecture.

- **[HSM Initialization](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_initialization.htm&release=264.0.0&type=5)**  
    A Hardware Security Module (HSM) must be initialized before it’s used. For the primary HSM, initialization creates a primary HSM encryption key pair and a primary HSM signing key pair. For each regional HSM, initialization creates a regional HSM encryption key pair.
- **[Per-Release Secret Generation and Export](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_secret_generation.htm&release=264.0.0&type=5)**  
    At the start of each release, a Salesforce cryptographic security officer conducts a High Assurance Virtual Ceremony (HAVC) to generate the per-release secrets and keys. Once created, the secrets are sent to the regional Shield KMSs.
- **[Shield KMS Startup](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_startup.htm&release=264.0.0&type=5)**  
    When the regional Shield KMS starts up in a production environment, it accesses each release’s encrypted secrets stored in the regional KMS. It then stores them in the encrypted key cache in preparation for deriving data encryption keys.
- **[On-Demand Tenant Secret Generation](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_ondemand_secretgen.htm&release=264.0.0&type=5)**  
    Customers can generate or upload key material every 24 hours in their production or Developer Edition orgs, and every 4 hours in sandbox orgs. Field-Level Encryption key material can be destroyed at any time. When a customer generates new key material, all future data is encrypted with the new final data encryption key (DEK). This DEK is derived by default. Customers can opt out of derivation and supply their own DEK.