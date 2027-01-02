---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9b31b9b20edcb5a5c556d964c407fc636d29e9fac961295146eaa2b6cddc73b4
title: Security
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.3/securing.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.3/securing
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b1c4748e1389b579a42231c0870398a3407362c83e9da9fd477fa3d30b7fffef
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
---
product: Mule Runtime
version: 4.3
keywords: security, securing
---

# Security

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

It is critical to ensure that the valuable information that a business stores and makes available
through software applications and web services is secure, protected from unauthorized users and
malicious attackers. But it is also critical that these protected resources, such as credit card
information or Social Security numbers, be immediately accessible to authorized, legitimate users
and systems to conduct business transactions.

To provide secure access to information, applications and services can apply a variety of security
measures. Mule runtime engine (Mule) provides several tools and methods that enables you to protect
applications:

- Securing application configuration properties

- Using the Cryptography module

- Configuring a FIPS 140-2 certified environment

- Securing flows with Spring security

- Configuring TLS cryptographic protocol

- Obtaining access to protected resource using Oath Authorization Grant Types

- Configuring the Mule Secure Token Service

## Secure Configuration Properties

Encrypting configuration properties for your applications involves creating a secure configuration
properties file, defining the secure properties in the file, and configuring the file in your
project with the Mule Secure Configuration Properties Extension module.

See details in [Secure Configuration Properties](https://docs.mulesoft.com/mule-runtime/4.3/secure-configuration-properties)

## Cryptography Module

Cryptography Module provides cryptography capabilities to a Mule application. Its main features
include:

- Symmetric encryption and decryption of messages.

- Asymmetric encryption and decryption of messages.

- Message signing and signature validation of signed messages.

The module supports these strategies to encrypt and sign your messages:

- JCE  
  Provides cryptography capabilities of Java Cryptography Extension.

- PGP  
  Provides signing and encryption using Pretty Good Privacy.

- XML  
  Provides signing and encryption of XML documents or elements.

For details, refer to [Cryptography Module](https://docs.mulesoft.com/cryptography-module/latest/).

## FIPS 140-2 Compliance Support

You can configure Mule 4 to run in a FIPS 140-2 certified environment if you meet the following two
requirements:

- A certified cryptography module installed in your Java environment

- Mule settings adjusted to run in FIPS security mode

See details in [FIPS 140-2 Compliance Support](https://docs.mulesoft.com/mule-runtime/4.3/fips-140-2-compliance-support)

## Spring Security

Spring Security provides authentication and authorization via JAAS, LDAP, CAS (Yale Central
Authentication service), and DAO. The following topics help get you started securing your flows
using Spring Security:

- [Configure LDAP Provider for Spring Security](https://docs.mulesoft.com/mule-runtime/4.3/setting-up-ldap-provider-for-spring-security)  
  Perform component authorization, or use it as a Mule security provider.

- [Component Authorization Using Spring Security](https://docs.mulesoft.com/mule-runtime/4.3/component-authorization-using-spring-security)  
  Configure authorization using Spring Security features on your Mule components, so that users with
  different roles can only invoke certain methods.

## TLS Configuration

TLS is a cryptographic protocol that provides communications security for your Mule app. Mule 4.x
supports Transport Layer Security (TLS) 1.1 and 1.2.

See details in [TLS Configuration](https://docs.mulesoft.com/mule-runtime/4.3/tls-configuration)

## OAuth Authorization Grant Types

There are four types of authorization grants that an OAuth consumer (a client app) can use to obtain
access to a protected resource from an OAuth service provider: Authorization Code, Implicit,
Resource Owner Password Credentials, and Client Credentials.

See details in [OAuth Authorization Grant Types](https://docs.mulesoft.com/mule-runtime/4.3/authorization-grant-types)

## Mule Secure Token Service

Mule supports the OAuth 2.0 protocol. How you configure OAuth 2.0 authorization depends on your
OAuth role and objective.

See details in [Mule Secure Token Service](https://docs.mulesoft.com/mule-runtime/4.3/mule-secure-token-service)
