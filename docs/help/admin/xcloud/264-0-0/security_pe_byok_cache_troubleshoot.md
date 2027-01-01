---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abbe88ecd746f62b6b14db29872b6cb244e787cc75d9bf7ebbc937db4d69578c
title: Troubleshoot Cache-Only Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_cache_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a00a8c482b64361616be2ae36a1f3f516340affa6bf03065610d50536bf2d6a
description: One or more of these frequently asked questions can help you troubleshoot any problems that arise with Shield Platform Encryption’s Cache-Only Key Service.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Troubleshoot Cache-Only Keys

One or more of these frequently asked questions can help you troubleshoot any problems that arise with Shield Platform Encryption’s Cache-Only Key Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

The callout to my key service isn’t going through. What can I do?

Callouts can fail for various reasons. Review the error message that displays and follow these tips for resolving the problem. All callouts are recorded in the [RemoteKeyCalloutEvent object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_remotekeycalloutevent.htm).

Cache-Only Key Service Errors and Status Codes   
| RemoteKeyCalloutEvent Status Code | Error | Tips for Fixing the Problem |
| --- | --- | --- |
| AUTHENTICATION\_FAILURE\_RESPONSE | Authentication with the remote key service failed with the following error: {error}. | Check the authentication settings for your chosen named credential. |
| DESTROY\_HTTP\_CODE | The remote key service returned an HTTP error: {000}. A successful HTTP response returns a 200 code. | To find out what went wrong, review the HTTP response code. |
| EMPTY\_RESPONSE | The remote key service callout returned an empty response. Contact your remote key service for help. | Contact your remote key service. |
| ERROR\_HTTP\_CODE | The remote key service returned an unsupported HTTP response code: {000}. A successful HTTP response returns a 200 code. | To find out what went wrong, review the HTTP response code. |
| ILLEGAL\_PARAMETERS\_IN\_JWE\_HEADER | Your JWE header must use {0}, but no others. Found: {1}. | Remove the unsupported parameters from your JWE header. |
| INCORRECT\_ALGORITHM\_IN\_JWE\_HEADER | The remote key service returned a JWE header that specified an unsupported algorithm (alg): {algorithm}. | The algorithm for encrypting the content encryption key in your JWE header must be in RSA-OAEP format. |
| INCORRECT\_DATA\_ENCRYPTION\_KEY\_SIZE | Data encryption keys encoded in a JWE must be 32 bytes. Yours is {value} bytes. | Make sure that your data encryption key is 32 bytes. |
| INCORRECT\_ENCRYPTION\_ALGORITHM\_IN\_JWE\_HEADER | The remote key service returned a JWE header that specified an unsupported encryption algorithm (enc): {your enc}. | The algorithm for encrypting the data encryption key in your JWE header must be in A256GCM format. |
| INCORRECT\_KEYID\_IN\_JSON | The remote key service returned JSON with an incorrect key ID. Expected: {valid keyID}. Actual: {invalid keyID}. | Check that you set up your named credential properly and are using the correct BYOK-compatible certificate. |
| INCORRECT\_KEYID\_IN\_JWE\_HEADER | The remote key service returned a JWE header with an incorrect key ID. Expected: {valid keyID}. Actual: {invalid keyID}. | Check that you set up your named credential properly and are using the correct BYOK-compatible certificate. |
| KEY\_HAS\_BEEN\_DESTROYED | Urgent: your key service unavailable. You can’t edit, view, or create encrypted records without the encryption key provided by this service. | Contact your Salesforce security admin. Tenant Secret ID: <key id> error. |
| MALFORMED\_CONTENT\_ENCRYPTION\_KEY | The remote key service returned a content encryption key in the JWE that couldn’t be decrypted with the certificate’s private key. Either the JWE is corrupted, or the content encryption key is encrypted with a different key. | Check that you set up your named credential properly and are using the correct BYOK-compatible certificate. |
| MALFORMED\_DATA\_ENCRYPTION\_KEY | The content encryption key couldn’t decrypt the data encryption key that was returned in the remote key service’s JWE. The data encryption key is either malformed, or encrypted with a different content encryption key. | Check that you set up your named credential properly and are using the correct BYOK-compatible certificate. Named credentials must call out to an HTTPS endpoint. |
| MALFORMED\_JSON\_RESPONSE | We can’t parse the JSON returned by your remote key service. Contact your remote key service for help. | Contact your remote key service. |
| MALFORMED\_JWE\_RESPONSE | The remote key service returned a malformed JWE token that can’t be decoded. Contact your remote key service for help. | Contact your remote key service. |
| MISSING\_PARAMETERS\_IN\_JWE\_HEADER | Your JWE header is missing one or more parameters. Required: {0}. Found:{1}. | Make sure that your JWE header includes all required values. For example, if Replay Detection is enabled, the JWE header must include the nonce value extracted from the cache-only key callout. |
| POTENTIAL\_REPLAY\_ATTACK\_DETECTED | The remote key service returned a JWE header with an incorrect nonce value. Expected: {0}. Actual: {1} | Make sure that your JWE header includes the RequestID included in the callout. |
| ACCESS TO NC DENIED | We couldn't access the credential. You don't have the required permissions, or the external credential you specified doesn't exist. | Make sure that you specified the correct named credential. Also, this error occurs if you haven’t added the autoproc user to the external credential principal permission set. See [Use a Named Principal-Based Credential for a Cache-Only Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_use_an_aws_kms_key_for_cok.htm&release=264.0.0&type=5 "You can use an externally managed key as your cache-only key. External credentials create a secure connection between Salesforce and your external-key repository. For optimal security, set up an external credential that uses a named principal to authenticate into your external service on behalf of all users authorized to manage key material. Salesforce recommends you use this method instead of a legacy named credential if you use an external key management service along with cache-only keys."). |
| RESPONSE\_TIMEOUT | The remote key service callout took too long and timed out. Try again. | If your key service is unavailable after multiple callout attempts, contact your remote key service. |
| UNKNOWN\_ERROR | The remote key service callout failed and returned an error: {000}. | Contact your remote key service. |
| UNKNOWN\_ERROR | The remote key service callout failed and returned an error: java.security.cert.CertificateExpiredException: Not After: {date and time of expiration} | The certificate for your cache-only key has expired. Update your cache-only key material to use an active BYOK-compatible certificate. |
| UNKNOWN\_EXCEPTION: Urgent | Your Cache-Only key is unavailable. | Refer to the “UNKNOWN\_EXCEPTION: Urgent” information later on this page. |

The following key service errors can prevent the callout from completing. If you see errors related to these problems, contact your key service administrator for help.

- The JWE is corrupt or malformed.
- The data encryption key is malformed.
- The key service returned a malformed JWE token.
- The key service returned an empty response.

For uniform resource use, Salesforce limits the amount of time for each key service callout to 3 seconds. If the callout takes more than the allotted time, Salesforce fails the callout with a timeout error. Check that your key service is available. Make sure that your named credential references the correct endpoint—check the URL, including the IP address.

Can I execute a remote callout in Apex?

Yes. Salesforce manages all authentication for Apex callouts that specify a named credential as the callout endpoint so that your code doesn’t have to. To reference a named credential from a callout definition, use the named credential URL. A named credential URL contains the scheme callout, the name of the named credential, and an optional path. For example: callout:My\_Named\_Credential/some\_path.

See [Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm) in the Apex Developer Guide.

Can I monitor my callout history?

If you want to review or track cache-only key events, use the RemoteKeyCalloutEvent standard object. Either use the `describeSObjects()` call to view event information, or an after insert Apex trigger to perform custom actions after each callout. For example, you can write a trigger that stores RemoteKeyCallout events in a custom object. When you store RemoteKeyCallout events in a custom object, you can monitor your callout history. See the [RemoteKeyCalloutEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_remotekeycalloutevent.htm) entry in the Salesforce Object Reference for more information.

The Setup Audit Trail tracks changes in key material state and named credential settings. Callout history isn’t recorded in log files.

I see “?????”, !!!!!, 08/08/1888, or 01/01/1777 instead of my data when I try to access data encrypted with a cache-only key, Why?

The value that you see is a string reserved for masking notifications. The presence of a reserved masked value means one of two things. Either the connection to your key service is broken and we can’t fetch your key, or the data is encrypted with a destroyed key. Check that your key service is available and that your named credential references the correct endpoint. If any key versions are marked as Destroyed as a result of a key service failure, recover the connection and activate the key version by hand. The topic [Why Isn't My Encrypted Data Masked?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_masking.htm&release=264.0.0&type=5 "If the Shield Platform Encryption service isn't available, you can mask data in some types of encrypted fields. Masking data helps you troubleshoot encryption key issues, not control user access to data. If you have data that you don't want some users to see, revisit those users' field-level security settings, record access settings, and object permissions.") lists all the reserved masking notification strings.

I see either “????? ?????” or the error "UNKNOWN\_EXCEPTION, Urgent: your key service unavailable. You can’t edit, view, or create encrypted records without the encryption key provided by this service. Contact your Salesforce security admin.” whenever I open records that contain previously encrypted data, Why?

This error can result if your Cache-Only key Key Management Server is unavailable. If you’re confident that your cache-only key exists, check that the connections from AWS to Hyperforce are allowed. Your AWS KMS must permit access to the required the Salesforce Hyperforce IP addresses.

We recommend that Hyperforce customers adopt best practices as documented in the topic [Preferred Alternatives to IP Allow listing on Hyperforce](https://help.salesforce.com/s/articleView?id=000394078&type=1&language=en_US).

My certificate is about to expire. What do I do?

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Salesforce is complying with an industry-wide reduction of the time to expiration for CA certificates. Please read the information in [Certificates in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_policy_and_rotation.htm&language=en_US) and plan accordingly.

Certificates you use just for uploading secrets, such as for BYOK, only need to be valid when you upload the key material. But for Cache-only Keys your certificate is actively used and must remain valid in order for Salesforce to unwrap the content encryption key (CEK) that wraps the underlying data encryption key (DEK) material. An expired certificate will prevent your Cache-only Key from being used.

Do I have to make a new named credential every time I rotate a key?

Nope. You can use a named credential with multiple keys. As long as you host your key material at the endpoint specified in an existing named credential, you’re all set. When you rotate your key material, change the key ID in the Unique Key Identifier field. Double-check that your new key is stored at the specified endpoint URL in your named credential.

Can I use legacy named credentials with cache-only keys?

Yes. You can use whichever type is supported by your external key service.

I’m still having problems with my key. Who should I talk to?

If you still have questions, contact your account executive or Salesforce Customer Support. They’ll put you in touch with a support team specific to this feature.

#### See Also

- [Object Reference for Salesforce and Lightning Platform: RemoteKeyCalloutEvent](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_remotekeycalloutevent.htm)
- [Preferred Alternatives to IP Allowlisting on Hyperforce](https://help.salesforce.com/s/articleView?id=000394078&type=1&language=en_US)
- [Key Management and Rotation](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_setup.htm&release=264.0.0&type=5 "With Shield Platform Encryption, you control and rotate the key material used to encrypt your data. You can use Salesforce to generate a tenant secret for you, which is then combined with a primary secret for each release to derive a data encryption key. This derived data encryption key is then used in encryption and decryption functions. You can also use the Bring Your Own Key (BYOK) service to upload your own key material. Or you can store your key material outside of Salesforce. Use the External Key Management Service or the Cache-Only Key Service to fetch your key material on demand.")