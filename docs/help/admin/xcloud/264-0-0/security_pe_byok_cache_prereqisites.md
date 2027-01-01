---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5251c73ec38e99c7ce7752bedc98f09a6a9f2dbc9d5a30af67ab7bf211a597c9
title: Prerequisites and Terminology for Cache-Only Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_cache_prereqisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_prereqisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d21e0952895560fbd5842da764e8750d30ea2a4d2be9bfdd82f9ab9a709aa3d
description: Shield Platform Encryption’s Cache-Only Key Service offers you more control over your key material. When you use cache-only keys, you control more of the key-management tasks. Before you start using the service, review how to create and host your key material in a way that’s compatible with Salesforce’s BYOK service. Also review several important terms relevant to the Cache-Only Key Service
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Prerequisites and Terminology for Cache-Only Keys

Shield Platform Encryption’s Cache-Only Key Service offers you more control over your key material. When you use cache-only keys, you control more of the key-management tasks. Before you start using the service, review how to create and host your key material in a way that’s compatible with Salesforce’s BYOK service. Also review several important terms relevant to the Cache-Only Key Service

## Prerequisites

- The Cache-Only Key Service is available for tenant secrets only. It isn’t compatible with Salesforce root keys, including database-specific root keys such as Search Index, Data 360, Backup & Recover, or Archive keys.
- Prepare your Salesforce org. Make sure that your org has at least one active Data in Salesforce key, either Salesforce-generated or one that you supply. You can create a tenant secret by clicking **Generate Tenant Secret** on the Key Management page in Setup.
- Generate and host key material. The cache-only key exchange protocol and format requires that keys are wrapped in an opinionated JSON Web Encryption (JWE). This format uses RSAES-OAEP for key encryption and AES GCM for content encryption.
- Use a secure, trusted service to generate, store, and back up your key material.
- Use and maintain a reliable high-availability key service. To mitigate any potential impact to business continuity, choose a high-availability key service with an acceptable service level agreement (SLA), predefined maintenance procedures, and processes.
- When the connection between Salesforce and your key service is broken, the Cache-Only Key Service can encrypt and decrypt data as long as your key material is in the cache. However, keys don’t stay in the cache for long.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note On average, the cache is flushed about every 72 hours. Some internal operations flush the cache every 24 hours.
- If your key material isn’t in the cache and the connection to your key service is broken, users can’t encrypt or decrypt records. Make sure that you use a key service that Salesforce can connect to at any time, especially during busy times, such as the end of the year or quarter.
- Maintain a secure callout endpoint. The cache-only key exchange protocol requires that keys are wrapped in an opinionated JSON format. Host your wrapped key inside the key response at a location Salesforce can request.
- The Cache-Only Key Service uses named credentials to establish a secure, authenticated connection to [allowed IP addresses and domains.](https://help.salesforce.com/articleView?id=000003652&type=1&language=en_US) You can configure your named credentials to use popular authentication formats, such as Mutual TLS and OAuth. You can change these authentication protocols at any time.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note A named credential for cache-only keys must specify a named principal. Creating a cache-only keys named credential requires the basic [Named Credentials process](https://help.salesforce.com/s/articleView?id=xcloud.nc_parts_of_nc.htm&type=5&language=en_US) with the added step of adding the `autoproc` user to a permission set. See [Use a Named Principal-Based Credential for a Cache-Only Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_use_an_aws_kms_key_for_cok.htm&release=264.0.0&type=5 "You can use an externally managed key as your cache-only key. External credentials create a secure connection between Salesforce and your external-key repository. For optimal security, set up an external credential that uses a named principal to authenticate into your external service on behalf of all users authorized to manage key material. Salesforce recommends you use this method instead of a legacy named credential if you use an external key management service along with cache-only keys.") for full details.
- Actively monitor your key service logs for errors. While Salesforce is here to help you with the Shield Platform Encryption service, you’re responsible for maintaining the high-availability key service that you use to host your key material. You can use the [RemoteKeyCalloutEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/api/sforce_api_objects_remotekeycalloutevent.htm) object to review or track cache-only key events.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)
    
    Warning Because you’re in control of your keys, you’re responsible for securing and backing up your key material. Salesforce can’t retrieve lost key material stored outside of our encrypted key cache.
- Know how to format and assemble your key material. Format key material hosted outside of Salesforce in a way that’s compatible with the Cache-Only Key Service. Make sure that you can generate these components in the required formats.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Cache-Only Key Components">
            <caption>Cache-Only Key Components</caption>
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d153136e110">Component</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d153136e113">Format</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e110 ">Data encryption key (DEK)</td>

                <td data-label="Format" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e113 ">AES 256-bit</td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e110 ">Content encryption key (CEK)</td>

                <td data-label="Format" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e113 ">AES 256-bit</td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e110 ">BYOK-compatible certificate</td>

                <td data-label="Format" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e113 ">
                  <p>A 4096-bit RSA certificate whose private key is encrypted with a derived,
                    org-specific tenant secret key.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png" alt="Important"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> Salesforce is complying with an
                        industry-wide reduction of the time to expiration for CA certificates. Please read the
                        information in <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_keys_policy_and_rotation.htm&amp;language=en_US" target="_blank">Certificates in Salesforce</a> and plan
                        accordingly.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e110 ">JSON Web Encryption content and header</td>

                <td data-label="Format" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e113 ">See a <a href="https://github.com/forcedotcom/CacheOnlyKeyWrapper" target="_blank">sample in Github</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e110 ">Algorithm for encrypting the CEK</td>

                <td data-label="Format" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e113 ">RSA-OAEP</td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e110 ">Algorithm for encrypting the DEK</td>

                <td data-label="Format" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e113 ">A256GCM</td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e110 ">Unique key identifier</td>

                <td data-label="Format" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e113 ">Allows numbers, uppercase and lowercase letters, periods, hyphens, and
                  underscores</td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e110 ">Initialization vector</td>

                <td data-label="Format" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e113 ">Encoded in base64url</td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e110 ">JSON web token ID (JTI)</td>

                <td data-label="Format" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d153136e113 ">A 128-bit hex encoded, randomly generated identifier</td>

              </tr>
            </tbody>
          </table>

Read more about assembling your key material in [Create and Assemble Your Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_create.htm&release=264.0.0&type=5 "The Shield Platform Encryption Cache-Only Key Service is compatible with 256-bit AES keys returned in a JSON response, and then wrapped using JSON Web Encryption (JWE)."). See [Cache-Only Key Wrapper](https://github.com/forcedotcom/CacheOnlyKeyWrapper) in GitHub for examples and a sample utility.

## Terminology

Here are some terms that are specific to the Cache-Only Key Service.

Content Encryption Key

For each key request, your key service endpoint generates a unique content encryption key. The content encryption key wraps the data encryption key, which is then encrypted by the key encrypting key. After that it’s placed in the JWE header of the key response.

JSON Web Encryption

The JSON-based structure that the Shield Platform Encryption service uses to encrypt content. JSON Web Encryption, or JWE, uses RSAES-OAEP for key encryption and AES GCM for content encryption.

JSON Web Token ID

A unique identifier for the JSON web token, which enables identity and security information to be shared across security domains.

Key Identifier

The Key ID (KID) is the unique identifier for your key. The KID is used as the suffix in the named credential and for validation of the KID in the response. In Setup, enter this identifier in the Unique Key Identifier field.