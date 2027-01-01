---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c529684053c17b9e40b4e896f8b32654444964e1817d6ab486ebafeb5fe78c1
title: Certificates in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_policy_and_rotation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_policy_and_rotation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 048734d75b42f7eb934fb62a9bade44a96669eae4c12e83478759058063af372
description: Understand how certificates are used in Salesforce and how they expire. To prevent disruption and potential downtime, replace your certificates before they expire. Processes can stop working when a certificate expires, which can lead to outages.
products:
  - Security
release: "264"
---
# Certificates in Salesforce

Understand how certificates are used in Salesforce and how they expire. To prevent disruption and potential downtime, replace your certificates before they expire. Processes can stop working when a certificate expires, which can lead to outages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

## Certificate Compliance and Expiration

Salesforce complies with the guidance of the Certification Authority Browser Forum (CA/Browser Forum), the organization that sets most of Web Public Key Infrastructure (WebPKI) rules. Salesforce adheres to their Transport Layer Security (TLS) Server Baseline Requirements, which change regularly. These requirements are outside of Salesforce control, and all certificate vendors are bound by the rules of the CA/Browser Forum.

The CA/Browser Forum is implementing a phased approach to shorten the maximum allowed certificate lifespan and the maximum reuse period for domain validation information.

- Until March 15, 2027, the maximum lifespan and maximum reuse period for domain validation information is 200 days.
- As of March 15, 2027, the maximum lifespan and maximum reuse period for domain validation information is 100 days.
- As of March 15, 2029, the maximum lifespan is 47 days and the maximum reuse period for domain validation information is 10 days.

These maximum lifespans and reuse periods apply at the time of certificate creation. For example, the latest possible expiration date of a TLS certificate created on June 1, 2025 is July 4, 2026. But the latest possible expiration date of a TLS certificate created on June 1, 2026 is December 18, 2026.

Because Salesforce complies with the guidance of the Certification Authority Browser Forum (CA/Browser Forum), these changes apply to certificates created in Salesforce.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important As we reach each milestone, these lifespans apply to all new certificates signed by a public Certificate Authority (CA), regardless of whether you, Salesforce, or a third party purchase the certificate. However, these changes have no impact on the expiration date of existing certificates. Self-signed certificates aren’t subject to the new lifespans or reuse periods for domain validation information, and there’s no change to the expiration date on existing certificates.

Currently, when you create a self-signed certificate in Salesforce, that certificate expires after one year. CA certificates that you import into Salesforce expire based on the rules of your vendor, which conform to CA/Browser Forum rules. The current maximum time period for domain validation information reuse is 200 days, after which Domain Control Validation (DCV) is required. Salesforce plans to publish a release note as we reach each milestone.

To receive notifications about upcoming expirations for certificates stored in your org, assign the Expired Certificate Notification permission to specific admins. See [Set Expired Certificate Notification Permission](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_set_expired_certificate_notification_permission.htm&release=264.0.0&type=5 "Limit who's notified about expiring certificates by assigning the Receive Certificate Expiration Notifications permission. When you assign this permission to at least one admin, users with the System Administrator profile or the Modify All Data permission receive emails about an expiring certificate only the day before it expires and the day of expiry. Admins with the permission receive emails at 60, 30, and 10 days before a certificate expires. If you don’t assign this permission to anyone, all users with either the System Administrator profile or the Modify All Data system permission continue to receive all certificate expiration emails."). Those notifications apply to certificates that are stored in your org, not Salesforce TLS certificates.

## Salesforce Certificates

To deliver a trustworthy experience, Salesforce uses High Availability (HA), Disaster Recovery (DR), load balancing, and auto-scaling technologies. With this approach, Salesforce orders and provisions certificates as needed. Hyperforce services already implement this approach.

Salesforce typically rotates the certificates that we provide at least 45 days before they expire, though a certificate can be rotated by the platform sooner.

## Salesforce Features That Use Certificates

In Salesforce, certificates are used for encryption in transit and [encryption at rest](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&type=5&language=en_US), for [Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth.htm&release=264.0.0&type=5 "In addition to authentication methods like single sign-on, Salesforce provides certificate-based authentication, which you can configure to authenticate your Salesforce users with unique PEM-encoded X.509 certificates."), and for some [Single Sign-On](https://help.salesforce.com/s/articleView?id=xcloud.sso_about.htm&release=264.0.0&type=5 "Single sign-on (SSO) is an authentication method that enables users to access multiple applications with one login and one set of credentials. For example, after users log in to your org, they can automatically access all apps from the App Launcher. You can set up your Salesforce org to trust a third-party identity provider to authenticate users. Or you can configure a third-party app to rely on your org for authentication.") options. You can also use a certificate that you own to serve a [custom domain](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US). If you use these features, prepare to update the related certificates according to the new cadence, as your certificate vendor is also bound by the CA/Browser Forum rules.

If you use a certificate stored in Salesforce to serve your custom domain, consider updating your custom domain to use the Salesforce CDN or a third-party CDN or service that manages certificates. The Salesforce CDN is available only for custom domains that serve an Experience Cloud site. Both configuration options reduce your effort to manage certificates with shorter lifespans.

## TLS Certificate Cryptography

All certificates that Salesforce uses for TLS have these properties.

- Key parameter: RSA 2048 bit, RSA 3072 bit, RSA 4096 bit, ECDSA P-384 curve, or ECDSA P-521 curve
- Signature algorithm: SHA256, SHA384, or SHA512

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important Verify that your software and hardware integrations support all these key parameters and signature algorithms. In particular, if an integration uses Java or SAP that’s more than 10 years old, that integration probably uses JDK 8 or earlier. Unless you use JDK 9 or higher, additional files are required to use today’s stronger cryptographic algorithms. See the Oracle [Java Cryptography Extension (JCE) Unlimited Strength Jurisdiction Policy Files Download](https://www.oracle.com/java/technologies/javase-jce-all-downloads.html).

## Create the Required Root Certificate Truststore

The certificates Salesforce issues are intended for use with TLS. Salesforce guarantees that our issued certificates chain to a root certificate authority (CA) on the [Mozilla Server Authentication (SSL/TLS) Root Certificates List](https://www.ccadb.org/resources). To support TLS in Salesforce, create a truststore that contains all those root CAs.

## Don't Pin Other Certificates

Certificate pinning is the practice of selecting a single certificate or set of certificates to trust that aren’t root CAs. Pinning is an outdated security practice that adds operational complexity, can cause outages when the pinned certificate expires, and can cause outages when you use a new certificate that's not part of the pinset. Outage risks increase as the maximum lifespan for a TLS certificate decreases.

In line with [OWASP’s guidance on Certificate and Public Key Pinning](https://owasp.org/www-community/controls/Certificate_and_Public_Key_Pinning), Salesforce strongly recommends against certificate pinning.

Certificate pinning isn’t supported in Hyperforce or for Marketing Cloud Engagement customers. And if you pin the authentication certificate for the Salesforce mobile app, users can’t log in after a certificate is rotated until you update the app or the user reinstalls the app.

If you pin certificates, we encourage you to stop that practice as soon as possible.

Although Salesforce strongly advises against certificate pinning, we recognize that some customers pin certificates for orgs in first-party (1P) data centers. For those customers, Salesforce announces upcoming certificate changes only for production orgs in 1P data centers until July 6, 2026. If your org isn’t on Hyperforce yet, you can receive those notifications via the [Certificate Changes Trailblazer Community group](https://trailhead.salesforce.com/trailblazer-community/groups/0F9300000001oAF).

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_warning.png)

Warning Salesforce plans to stop public certificate rotation announcements for 1P production orgs on July 6, 2026.

## Automate Certificate Rotation

To create and update self-signed and Certificate Authority (CA)—signed certificates in Salesforce, use the Metadata API type.

## Global Trust Store vs. Certificate Trust Store

The Salesforce global trust store compares to the Certificate Trust Store as follows:

 
| Salesforce Global Trust Store | Certificate Trust Store |
| --- | --- |
| A single, shared trust store maintained by Salesforce across all tenants. | Each Salesforce org gets its own isolated trust store. |
| Contains a standard set of trusted root/intermediate CAs. | Supports private/internal CAs that wouldn't be in a global store. For example, your org's internal PKI. |
| Tenants have no control over what's in it — it's one-size-fits-all. | Changes in one org's trust store have no impact on other orgs. |
| If Salesforce adds or removes a CA, it affects every org simultaneously. | Changes in one org's trust store have no impact on other orgs. |
| Works fine for standard public CAs (DigiCert, Comodo, etc.), but doesn't accommodate custom or private CAs. | Enables compliance with strict security policies that require controlling exactly which CAs are trusted. |

#### See Also

- [Certificates and Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_about.htm&release=264.0.0&type=5 "Salesforce certificates and key pairs are used for signatures that verify a request is coming from your org. They’re used for authenticated SSL communications with an external website, or when using your Salesforce org as an Identity Provider. You only need to generate a Salesforce certificate and key pair if you're working with an external website that wants verification that a request is coming from a Salesforce organization.")
- [_Metadata API Developer Guide_: Certificate](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_certificate.htm)
- [Manage Your Certificate Trust Store](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_trust_store_manage.htm&release=264.0.0&type=5 "Use the Certificate Trust Store to maintain a repository of root certificates for validating inbound TLS connections (not inbound mTLS). The Certificate Trust Store is tied to your individual Salesforce org and isn’t shared with others. By managing your own trust store, you can ensure that integrations align with your specific security and compliance requirements.")