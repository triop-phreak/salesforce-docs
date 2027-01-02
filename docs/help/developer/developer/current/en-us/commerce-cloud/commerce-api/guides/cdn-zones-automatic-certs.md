---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30464b0b82b10f837a3b8420d95550b36a92ecd6dff47b774d31fed47edb7b3a
title: eCDN Automatic Certificates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/cdn-zones-automatic-certs.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-automatic-certs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b5f9b3f23eafa453adfac60584d48ab3199a953dcf182dfd62fb86b5879635d
products:
  - B2C Commerce
---
# eCDN Automatic Certificates

Use eCDN automated certificates to serve storefront traffic over HTTPS without the hassle of managing certificates.

This guide covers how to enable it on new and existing hostnames as well as legacy eCDN zones using the CDN Zones API.

See who renews each certificate, and what to keep in place so that automatic renewal succeeds, in [eCDN Certificate Lifecycle for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_certificate_lifecycle.htm&language=en_US&type=5).

**note:** **You can also manage automated certificates in Business Manager.** _For more information, see [Add a Managed SSL Certificate for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_add_managed_ssl_certificates.htm&language=en_US&type=5)_.

## Prerequisites

1. Familiarize yourself with [Authorization for SCAPI Admin APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-admin-apis.html)
2. You must have an Account Manager API Client with the scope `sfcc.cdn-zones.rw`.
3. You must have an existing proxy zone associated with the hostname you'd like to use.
4. You must have a proxy zone. Automatic certificates are not supported by legacy zones. If you have a legacy zone, first [migrate to a proxy zone](#migrate-from-legacy-zones-to-proxy-zones-to-use-automatic-certificates).
5. You must know the zone ID of the proxy zone to be used with automatic certificates. To get this info, use [getZonesInfo](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getZonesInfo).

## Enable Automatic Certificates on an Existing Hostname

To use an automated certificate with an existing hostname that is associated with a custom certificate, lookup its certificate ID with [getCertificates](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getCertificates). Next, call [updateCertificate](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=updateCertificate):

```bash
curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/certificates/$CERTIFICATE" \
  --request 'PATCH' \
  --header "Authorization: Bearer $TOKEN" \
  --header 'Content-Type: application/json' \
  --data '{
    "hostname": "www.example.com",
    "certificateType": "automatic",
    "certificateAuthority": "lets_encrypt"
  }'
```

This call replaces the existing custom certificate with an automated certificate without downtime.

Let's review the data provided in the request body.

The value of `hostname` is the domain you'd like to use with the automated certificate. Set `certificateType` explicitly to `automatic`. If you omit it, `updateCertificate` uses `custom`, which is a self-managed certificate. Finally, `certificateAuthority` controls which certificate authority is used to issue the certificate. The value must be either `lets_encrypt` or `google`. In Business Manager, those choices are Let's Encrypt and Google. If you publish CAA records, allow `letsencrypt.org` for Let's Encrypt or `pki.goog` for Google Trust Services.

## Enable Automatic Certificates on a New Hostname

To use an automated certificate with a new hostname, follow the instructions in [Embedded CDN Overview](https://help.salesforce.com/s/articleView?id=cc.b2c_embedded_cdn_overview.htm&language=en_US&type=5). Rather than adding a certificate through Business Manager, call [addCertificateForZone](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=addCertificateForZone):

```bash
curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/certificates" \
  --header "Authorization: Bearer $TOKEN" \
  --header 'Content-Type: application/json' \
  --data '{
    "hostname": "www.example.com",
    "certificateType": "automatic",
    "certificateAuthority": "lets_encrypt"
  }'
```

Set `certificateType` explicitly to `automatic`. If you omit it, `addCertificateForZone` uses `custom`, which is a self-managed certificate. Business Manager also selects **Self-Managed Certificate** on **New Certificate** until you change it.

## Migrate from Legacy Zones to Proxy Zones to Use Automatic Certificates

Automatic certificates are not available for legacy zones.

**note:** A zone is a legacy zone if it does not end in `cc-ecdn.net`.

For more information on proxy and legacy zones, review [Embedded CDN Overview](https://help.salesforce.com/s/articleView?id=cc.b2c_embedded_cdn_overview.htm&language=en_US&type=5).

To use automatic certificates, you must first migrate to proxy zones.

To migrate to a proxy zone:

1. Create the storefront zones with [createStorefrontZone](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=createStorefrontZone).
2. Copy required settings from your legacy zones to the proxy zones.
3. Request an automatic certificate with [addCertificateForZone](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=addCertificateForZone).
4. Perform a DNS cutover by updating your storefront's DNS records.

First, create your storefront zone:

```bash
curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/storefront-zones" \
  --header "Authorization: Bearer $TOKEN" \
  --header 'Content-Type: application/json' \
  --data '{
    "domainName": "example.com"
  }'
```

**note:** You must create the storefront zone for both your `prd` and `dev` organization IDs to continue to manage your zones in Business Manager.

Second, copy any required settings from your legacy zones using [createFirewallRule](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=createFirewallRule), [updateSpeedSettings](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=updateSpeedSettings) and [updateSecuritySettings](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=updateSecuritySettings).

Third, request an automatic certificate with [addCertificateForZone](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=addCertificateForZone):

```bash
curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/certificates" \
  --header "Authorization: Bearer $TOKEN" \
  --header 'Content-Type: application/json' \
  --data '{
    "hostname": "www.example.com",
    "certificateType": "automatic",
    "certificateAuthority": "lets_encrypt"
  }'
```

Finally, perform a DNS cutover by updating your storefront's DNS records. Get the DNS CNAME record value from [getZonesInfo](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getZonesInfo)'s `name` property.

```txt
www.example.com    CNAME    commcloud.prod-abcd-example-com.cc-ecdn.net.
```

## Advanced Topics

Refer to the following sections for additional use case information.

### Revert to Custom Certificates

You can update an automatic certificate to a custom certificate using [updateCertificate](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=updateCertificate). For the renewal steps, see [Renew a Custom Certificate](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-custom-certs.md#renew-a-custom-certificate).

### CDN Stacking

In a stacking configuration, certificate renewals require validation, just as when certificates are initially requested. When shopper traffic reaches eCDN directly, or a stacked CDN forwards the HTTP validation path to eCDN over HTTP and does not redirect it to HTTPS, eCDN completes HTTP validation by serving the challenge from the edge. You don't add a DNS record for that path.

When a stacked CDN doesn't forward the HTTP validation path, or redirects it to HTTPS, use TXT validation and DCV delegation. The DCV delegation CNAME is on the certificate row in Business Manager and in the [getCertificates](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getCertificates) response, in `dcvDelegationRecords` (`dcvCname` and `dcvCnameValue`). Add that CNAME to your DNS. If that list is empty and Business Manager doesn't show a DCV delegation CNAME, contact Support. Without DCV delegation, add a new TXT record each time the certificate renews, every three months, unless your stacked CDN forwards the HTTP validation path to eCDN. The new TXT values appear about 30 days before the certificate expires. Renewal tries HTTP validation first. Use DCV delegation to avoid this manual step. With DCV delegation, renewal uses the delegated CNAME, so you don't need the HTTP path. Keep that CNAME in place.

```text
http://<hostname>/.well-known/acme-challenge/<random-validation-key>
```

**tip:** This check uses HTTP, not HTTPS. Confirm the URI is available over HTTP.

The same rules are in [DNS Mapping for eCDN Zones](https://help.salesforce.com/s/articleView?id=cc.b2c_dns_mapping_for_ecdn_zones.htm&language=en_US&type=5).

If you use certificate pinning, you can't use automatic certificates, because the certificate can change at any time.

### Validation Methods

There are two choices of validation for automated certificates: HTTP and DNS. Hostname pre-validation before a DNS cutover uses a related TXT record. See [Validate the Hostname and Cut Over DNS](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones.md#validate-the-hostname-and-cut-over-dns).

HTTP validation is used by default is the right choice in most cases.

Where a short issue delay is not acceptable, use DNS validation by providing the `certificateValidation` request property with a value of `txt`:

```bash
curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/certificates" \
  --header "Authorization: Bearer $TOKEN" \
  --header 'Content-Type: application/json' \
  --data '{
    "hostname": "www.example.com",
    "certificateType": "automatic",
    "certificateAuthority": "lets_encrypt",
    "certificateValidation": "txt"
  }'
```

Use [getCertificates](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getCertificates)'s `customHostnameVerificationTXTName` and `customHostnameVerificationTXTValue` response properties to create your validation DNS TXT record.

You can change a certificate's validation type using [updateCertificate](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=updateCertificate).

## Constraints

- Automated certificates are only available for proxy zones.
- You can request up to five hundred automated certificates per zone.
- Automated certificates are only available from Let's Encrypt and Google certificate authorities. To use a different certificate authority or a certificate with extended validation, use custom certificates.
