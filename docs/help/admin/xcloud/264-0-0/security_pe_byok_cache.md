---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb1ff9e694b39fcf9ac4254085f88025df45e8de012ec9e46acaf3ab2cfc5ec2
title: Cache-Only Key Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0fe0d8f6ca94c92e2ead6f3d394b807e017d542e7ffbbb9bca53064c5258407
description: Shield Platform Encryption’s Cache-Only Key Service addresses a unique need for non-persisted key material. You can store your key material outside of Salesforce in any key repository or service that you control and have the Cache-Only Key Service fetch your key on demand from that key service. Your key service transmits your key over a secure channel that you configure, and the Cache-Only Key Service uses your key for immediate encrypt and decrypt operations. Salesforce doesn’t retain or persist your cache-only keys in any system of record or backups. You can revoke key material at any time.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Cache-Only Key Service

Shield Platform Encryption’s Cache-Only Key Service addresses a unique need for non-persisted key material. You can store your key material outside of Salesforce in any key repository or service that you control and have the Cache-Only Key Service fetch your key on demand from that key service. Your key service transmits your key over a secure channel that you configure, and the Cache-Only Key Service uses your key for immediate encrypt and decrypt operations. Salesforce doesn’t retain or persist your cache-only keys in any system of record or backups. You can revoke key material at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Both BYOK and the Cache-Only Key service give you full control over which key service you use for your external keys. EKM supports only AWS KMS.

- **[How Cache-Only Keys Works](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_how.htm&release=264.0.0&type=5)**  
    The Shield Platform Encryption Cache-Only Key Service provides access to various key services to generate, secure, and store your key material. Because a cache-only key bypasses the key derivation process, it’s used to directly encrypt and decrypt your data. You can use an on-premises key service, host your own cloud-based key service, or use a cloud-based key brokering vendor. Services that incorporate named principals for credentials are recommended, although key services that use legacy named credentials without named principals are supported.
- **[Prerequisites and Terminology for Cache-Only Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_prereqisites.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption’s Cache-Only Key Service offers you more control over your key material. When you use cache-only keys, you control more of the key-management tasks. Before you start using the service, review how to create and host your key material in a way that’s compatible with Salesforce’s BYOK service. Also review several important terms relevant to the Cache-Only Key Service
- **[Optimize Security Using Named Credentials and Cache-Only Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_use_an_aws_kms_key_for_cok.htm&release=264.0.0&type=5)**  
    You can use an externally managed key as your cache-only key. External credentials create a secure connection between Salesforce and your external-key repository. For optimal security, set up an external credential that uses a named principal to authenticate into your external service on behalf of all users authorized to manage key material. Salesforce recommends you use this method instead of a legacy named credential if you use an external key management service along with cache-only keys.
- **[Create and Assemble Your Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_create.htm&release=264.0.0&type=5)**  
    The Shield Platform Encryption Cache-Only Key Service is compatible with 256-bit AES keys returned in a JSON response, and then wrapped using JSON Web Encryption (JWE).
- **[Add Replay Detection for Cache-Only Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_replay.htm&release=264.0.0&type=5)**  
    Replay detection protects your cache-only keys if a callout is fraudulently intercepted. When enabled, replay detection inserts an autogenerated, unique marker called a RequestIdentifier into every callout. The RequestIdentifier includes the key identifier, a nonce generated for that callout instance, and the nonce required from the endpoint. The RequestIdentifier serves as a random, one-time identifier for each valid callout request. After you set up your key service to accept and return the RequestIdentifier, any callout with missing or mismatched RequestIdentifiers is aborted.
- **[Check Your Cache-Only Key Connection](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_check.htm&release=264.0.0&type=5)**  
    Because your cache-only key material is stored outside of Salesforce, it’s important to maintain a functional callout connection. Use the Callout Check page to monitor your connection and quickly respond to key service interruptions that could prevent the service from fetching your keys.
- **[Destroy a Cache-Only Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_destroy.htm&release=264.0.0&type=5)**  
    When you destroy a cache-only key, you’re destroying two things: the key in the cache and the callout connection to the key service.
- **[Reactivate a Cache-Only Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_activate.htm&release=264.0.0&type=5)**  
    If you still have your named credential associated with a key that was destroyed in Salesforce, you can reactivate a destroyed cache-only key from Setup or programmatically through the API. Reactivating a destroyed key makes it the active key. Before you reactivate a destroyed key, make sure that the corresponding key service connection is recovered.
- **[Considerations for Cache-Only Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_considerations.htm&release=264.0.0&type=5)**  
    These considerations apply to all data that you encrypt using the Shield Platform Encryption Cache-Only Key Service.
- **[Troubleshoot Cache-Only Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_troubleshoot.htm&release=264.0.0&type=5)**  
    One or more of these frequently asked questions can help you troubleshoot any problems that arise with Shield Platform Encryption’s Cache-Only Key Service.

#### See Also

- [How Key Material Is Stored](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_how_key_material_is_stored.htm&release=264.0.0&type=5 "The critical components of the Security Platform Encryption architecture—the KDF secrets, KDF salt, wrapping keys, and DEKs—are secured using a tiered structure that incorporates wrapped keys, signing, and key derivation.")
- [External Key Management](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_overview.htm&release=264.0.0&type=5 "Shield External Key Management (EKM) connects your Salesforce implementation to your key material in an external key management service (KMS). Shield Platform Encryption then uses that key material to encrypt and decrypt your Salesforce data. EKM fetches your keys on demand from the external KMS over a secure channel.")
- [Key Management and Rotation](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_setup.htm&release=264.0.0&type=5 "With Shield Platform Encryption, you control and rotate the key material used to encrypt your data. You can use Salesforce to generate a tenant secret for you, which is then combined with a primary secret for each release to derive a data encryption key. This derived data encryption key is then used in encryption and decryption functions. You can also use the Bring Your Own Key (BYOK) service to upload your own key material. Or you can store your key material outside of Salesforce. Use the External Key Management Service or the Cache-Only Key Service to fetch your key material on demand.")