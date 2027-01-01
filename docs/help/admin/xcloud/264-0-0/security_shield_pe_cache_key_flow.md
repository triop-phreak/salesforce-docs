---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da29a592ed8cb25d0521a271f6d604fc65a3938a0d24ea63d6e4d6abc6825e0e
title: Cache-Only Key Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_cache_key_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_cache_key_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14c90062e8d244ba31f68f7c6290cb57bd40a5886d2eb8d16b66e3366e420be3
description: With Field-Level Encryption (FLE), you can insert a final data encryption key into the encrypted key cache. You supply a cache-only key as an encrypted JWE JSON file, wrapped with your content encryption key.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Cache-Only Key Flow

With Field-Level Encryption (FLE), you can insert a final data encryption key into the encrypted key cache. You supply a cache-only key as an encrypted JWE JSON file, wrapped with your content encryption key.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/images/icon_note.png)

Note Customer-supplied cache-only keys are available for application tier applications, such as FLE, Event bus, and so on. They’re not supported for Database Encryption, nor are they supported for Search Index encryption on Hyperforce.

![Cache-only key flow diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-product/images/pe_cache_key_flow.png)

1. Users prepare their key material. Cache-only key material is wrapped in a JSON format.
    1. The user generates a 256-bit AES data encryption key by using a cryptographically secure method.
    2. The user generates and downloads a BYOK-compatible certificate.
    3. The user creates a JWE protected header. The JWE protected header is a JSON object with three claims: the algorithm used to encrypt the content encryption key, the algorithm used to encrypt the DEK, and the unique ID of the cache-only key.
    4. The user encodes the JWE protected header as BASE64URL(UTF8(JWE Protected Header)).
    5. The user encrypts the content encryption key with the public key from the BYOK certificate by using the RSAES-OAEP algorithm. The user then encodes this encrypted content encryption key as BASE64URL(Encrypted CEK).
    6. The user generates an initialization vector for use as input to the DEK’s AES wrapping and then encodes it in base64url.
    7. The user wraps the DEK with the content encryption key.
        1. Encode the JWE header as ASCII(BASE64URL(UTF8(JWE Protected Header))).
        2. Reform authenticated encryption on the DEK with the AES GCM algorithm. Use the content encryption key as the encryption key, the initialization vector (the bytes, not the base64URL encoded version), and the Additional Authenticated Data value, requesting a 128-bit Authentication Tag output.
        3. Encode the resulting ciphertext as BASE64URL(Ciphertext).
        4. Encode the Authentication Tag as BASE64URL(Authentication Tag).
    8. The user assembles the JWE as a compact serialization of all the preceding values, concatenating values separated by a period.
2. Users prepare a Salesforce named credential to serve as a secure callout connection, specifying their external key service as the endpoint. (Named principals are also supported.)
3. The user accesses or writes encrypted data.
4. The encryption service requests key material from the encrypted key cache for a DEK.
5. If no DEK is returned, the encryption service initiates a request to the endpoint specified in the customer-created named credential.
6. The customer’s key service returns a content encryption key wrapped in a key encryption key, formatted as a JSON Web Encryption structure (JWE).
7. The encrypted key cache validates the response and sends the content encryption key to the regional Shield KMS to be unwrapped.
8. The regional Shield KMS unwraps the content encryption key with the HSM-generated certificate’s key encryption key.
9. The regional Shield KMS returns the unwrapped content encryption key to the encrypted key cache over a TLS-secured channel.
10. The DEK is unwrapped with the content encryption key.
11. The DEK is wrapped with a cache key-encrypting key and placed in the encrypted key cache for encrypt and decrypt operations.