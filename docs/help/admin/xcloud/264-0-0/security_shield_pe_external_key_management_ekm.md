---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46d4121a0e0f3e75e5238ed373db1afc44958525e16c77f7428f0d739742d810
title: External Key Management (EKM) Option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_external_key_management_ekm.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_external_key_management_ekm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23010be1bbf77364ad541b7b7c350224ca2ae5bf22a305b6ccf3ec2e1d8f35af
description: EKM provides the ability to set up and configure keys within supported public cloud key management services controlled by the customer, for use by Salesforce as permitted by the customer. After the wrapped DEKs are in place, they’re used like any other Shield Platform Encryption DEK. When they’re needed, Shield Platform Encryption sends the wrapped DEK to the external KMS via TLS and requests that it unwrap the DEK. The unwrapped DEK is returned to Shield Platform Encryption via TLS and placed in the encrypted key cache. The DEK is cached for a limited time and never persisted as plain text.
products:
  - Security
  - Cross Cloud
release: "264"
---
# External Key Management (EKM) Option

EKM provides the ability to set up and configure keys within supported public cloud key management services controlled by the customer, for use by Salesforce as permitted by the customer. After the wrapped DEKs are in place, they’re used like any other Shield Platform Encryption DEK. When they’re needed, Shield Platform Encryption sends the wrapped DEK to the external KMS via TLS and requests that it unwrap the DEK. The unwrapped DEK is returned to Shield Platform Encryption via TLS and placed in the encrypted key cache. The DEK is cached for a limited time and never persisted as plain text.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/images/icon_note.png)

Note Salesforce currently supports Amazon Web Services (AWS) KMS as one of the external KMS options. We plan to expand the supported list of external KMS providers over time.

EKM uses a root key. A root key tracks the key that the customer admin manages on the external KMS. Customers apply Salesforce generated root key policies within the Shield Platform Encryption UI. They then add these policies to their external KMS account. The policies enable Shield Platform Encryption to do two things:

- Request that the root key on the external KMS create a wrapped DEK.
- Request unwrapping of a wrapped DEK by the root key on the external KMS.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/images/icon_example.png)

Example External AWS KMS Example

A company wants to take advantage of its investment in AWS KMS key management. It creates a root key specially for the purpose of Shield Platform Encryption operations.

In Salesforce, they generate a unique AWS KMS Key Policy to permit the Shield Platform Encryption service to perform the minimum required operations.

- Once their Salesforce admin vets the policy and applies it on the AWS KMS Key that they own, the setup is complete. Salesforce creates the first EKM based DEK, and an active root key appears under the Root Key Inventory of the Key Management Page in Salesforce setup.
- With an active Root key available, the customer can trigger DEK generation. This action requires a Generate DEK request from Salesforce to the External AWS KMS.
- The AWS KMS generates a symmetric AES 256 key and wraps the key by using the root key. The only copy of the generated and wrapped DEK is returned to Salesforce to be persisted securely.
- When the DEK is needed, Salesforce Shield Platform Encryption invokes the Decrypt operation on the external AWS KMS via the Salesforce Regional KMS (the authorized principal). As part of the Decrypt request, Salesforce passes the wrapped DEK, the necessary encryption context, and the AWS KMS Key Reference back to the external AWS KMS. The plaintext DEK is then returned to Salesforce by way of a TLS connection. Finally, the key is passed to the specific internal service that needs the key via mTLS.

- **[External Key Management Flow](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_ekm_flow.htm&release=264.0.0&type=5)**  
    For EKM, Shield Platform Encryption relies on the customer’s external KMS to generate and secure the DEKs used by the Shield Platform encryption service. These DEKs reside with the Shield Platform encrypted key cache in a wrapped state. When encryption or decryption operations are needed, the appropriate DEK is unwrapped by the external KMS. The customer key service then sends the unwrapped DEK securely back to the Shield Platform encryption service, which stores it in the Salesforce encrypted key cache. Encryption and decryption operations then use the cached DEKs.