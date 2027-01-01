---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6356edc3b74b4c43354cb4bf13984e3b7761c0cc73b37d7c0d0b8836d86e07f5
title: Components Involved in Deriving Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14c72f73f3c12cf263f386ef435f0a9cba80444e909098d9f3f7f56cc8006082
description: Encryption keys are derived with a combination of hardware security modules (HSMs) and key derivation servers.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Components Involved in Deriving Keys

Encryption keys are derived with a combination of hardware security modules (HSMs) and key derivation servers.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

Application Servers

Servers in production environments that run Salesforce. When a customer attempts to read or write encrypted data or generate a tenant secret, the application server communicates with a regional KMS to process the request.

External Key Management Service

Service that you use when fully managing your own data encryption keys by using the External Key Management Service or the Cache-Only Key Service.

Primary HSM (nShield® Connect HSM model XC)

A FIPS 140-2 Level 3 hardware-compliant network appliance that generates per-release secrets and secret-wrapping keys and signs the public keys of regional HSMs. The primary HSM is located in the primary KMS. Access to the HSM is controlled through a High Assurance Virtual Ceremony (HAVC).

The primary HSM public signing key is used to sign and verify each regional HSM’s public encryption key. At the start of each release, the primary and regional HSM public encryption keys are used to separately encrypt a per-release primary key wrapping key, which is used to encrypt the remainder of the per-release secrets used to derive data encryption keys.

Salesforce Search Index

Servers in production environments that manage Salesforce searches. When a user attempts to query encrypted data, the search index processes the request.

Shield KMS Server

Shield Platform Encryption uses a single primary KMS and multiple regional KMSs. The primary KMS is the first KMS to receive the per-release secrets. It makes those secrets available to regional KMSs, and it services key material requests like any regional KMS server.