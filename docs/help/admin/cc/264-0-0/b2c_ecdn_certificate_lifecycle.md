---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ada1eab9afac269c572379c585d223c99fdeb89fdeb9e4a18debc4ba2815dfb6
title: eCDN Certificate Lifecycle for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ecdn_certificate_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_certificate_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2e3a300edc551abf4afd6cbc1236868617363e877fb62dfb60f94e736233944
description: See who renews each embedded CDN (eCDN) certificate, what to keep in place so that automatic renewal succeeds, and how to check expiry before it causes a storefront outage.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# eCDN Certificate Lifecycle for B2C Commerce

See who renews each embedded CDN (eCDN) certificate, what to keep in place so that automatic renewal succeeds, and how to check expiry before it causes a storefront outage.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Hostname and certificate management isn't available on Salesforce Commerce API (SCAPI) zones. Salesforce manages the SCAPI hostname and certificates. See [SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&release=264.0.0&type=5 "A SCAPI zone is the Salesforce-managed eCDN zone that fronts Salesforce Commerce API (SCAPI) traffic. Starting with B2C Commerce 26.10, the Production instance includes a subset of eCDN security controls and analytics for this zone in Business Manager and the CDN API, with no support case required.").

## Who Renews Each Certificate

Use an eCDN managed certificate unless you pin the certificate, you need a certificate authority other than Let's Encrypt or Google, or you need extended validation. An eCDN managed certificate can change at any time, so certificate pinning can't use it. Automatic certificates are available only on proxy zones. Legacy zones don't support them.

Business Manager selects **Self-Managed Certificate** when you click **New Certificate**. `addCertificateForZone` and `updateCertificate` use `custom` when you omit `certificateType`. Set `certificateType` explicitly on both calls. To use an eCDN managed certificate, select **eCDN Managed Certificate**, or set `certificateType` to `automatic`.

| Certificate | Who Renews It | When to Use It |
| --- | --- | --- |
| eCDN managed (automatic) | Salesforce issues the certificate and renews it. | Default for a proxy zone. Not for certificate pinning. |
| Self-managed (custom) | You get the certificate from your certificate authority, upload it, and renew it. | When you pin the certificate, need a different certificate authority, or need extended validation. |

For certificate limits, see [DNS Mapping for eCDN Zones](https://help.salesforce.com/s/articleView?id=cc.b2c_dns_mapping_for_ecdn_zones.htm&release=264.0.0&type=5 "To route a hostname's traffic through its embedded CDN (eCDN) zone, map DNS from your provider to the zone and validate the zone's SSL certificate. Understand the mapping rules, validation methods, and certificate limits before you add or update a certificate."). For legacy zone rules, see [Legacy Zones and Proxy Zone Migration](https://help.salesforce.com/s/articleView?id=cc.b2c_migrating_proxy_zones.htm&release=264.0.0&type=5 "Migrate legacy zones to proxy zones by using B2C Commerce Business Manager or the CDN-API. Proxy zones give you standard eCDN configuration and the latest security features, and they prevent common hierarchy-assignment issues.").

## Keep Automatic Renewal Working

Salesforce can renew an eCDN managed certificate only while domain validation still succeeds. Keep the validation records in place after the certificate is issued.

- **HTTP validation.** Use HTTP validation when storefront traffic reaches eCDN directly, or when a stacked CDN forwards `http://<YOUR_DOMAIN>/.well-known/acme-challenge/<TOKEN>` to eCDN over HTTP and does not redirect that path to HTTPS. eCDN serves that path from the edge. You don't add a DNS record for this path.
- **TXT validation and DCV delegation.** Use TXT validation when a stacked CDN doesn't forward that HTTP path to eCDN, or redirects it to HTTPS. Add the DCV delegation CNAME from the certificate row in Business Manager, or from `dcvDelegationRecords` in the `getCertificates` response, to your DNS. Each record has `dcvCname` and `dcvCnameValue`. If the certificate row and the response don't include a DCV delegation record, contact Support. Without DCV delegation, add a new TXT record each time the certificate renews, every three months, unless your stacked CDN forwards the HTTP validation path to eCDN. The new TXT values appear about 30 days before the certificate expires. Renewal tries HTTP validation first. Use DCV delegation to avoid this manual step. With DCV delegation, renewal uses the delegated CNAME, so you don't need the HTTP path. Keep that CNAME in place.
- **CAA records.** If you publish Certification Authority Authorization (CAA) records, then allow the issuer for the certificate authority that you select. For Let's Encrypt, the issuer identifier is `letsencrypt.org`. For Google Trust Services, the issuer identifier is `pki.goog`. In Business Manager, those choices are Let's Encrypt and Google. A CAA record that doesn't include the selected issuer blocks issuance and renewal.

For the validation methods and how to choose one, see [DNS Mapping for eCDN Zones](https://help.salesforce.com/s/articleView?id=cc.b2c_dns_mapping_for_ecdn_zones.htm&release=264.0.0&type=5 "To route a hostname's traffic through its embedded CDN (eCDN) zone, map DNS from your provider to the zone and validate the zone's SSL certificate. Understand the mapping rules, validation methods, and certificate limits before you add or update a certificate.").

## Renew a Self-Managed Certificate

You renew a self-managed certificate. Salesforce doesn't renew it. Renew at least 30 days before the certificate expires, and before a code freeze or a peak traffic period. Your certificate authority can also send an expiry notice. Treat that notice as a prompt to upload the replacement, not as a renewal by itself.

Upload the replacement in Business Manager, or with the CDN Zones API. See [Update a Self-Managed SSL Certificate](https://help.salesforce.com/s/articleView?id=cc.b2c_update_a_zones_self_managed_certificate.htm&release=264.0.0&type=5 "When your self-managed SSL certificate expires, or you update the hostnames assigned to a self-managed SSL certificate, upload a replacement certificate in Business Manager for B2C Commerce and remap DNS.") and [eCDN Custom Certificates](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-custom-certs.html#renew-a-custom-certificate).

For a certificate that covers more than one hostname, and for a wildcard certificate, upload the same certificate once for each hostname.

## Check Certificate Expiry

From the App Launcher, select **Administration** | **Sites** | **Embedded CDN Settings**, open the zone, and then select the Crypto tab. Open the certificate row. The expanded view shows the expiration details, the certificate type, the hostnames, the issuer, and the validation method.

To list certificates for a zone with the CDN Zones API, call `getCertificates`:

```
curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/certificates" \
  --header "Authorization: Bearer $TOKEN"
```

The token comes from an Account Manager API client with the `sfcc.cdn-zones` scope. A client with `sfcc.cdn-zones.rw` can make this call too. The call returns 25 certificates by default and 50 at most. A zone can have up to 500 auto-renewing eCDN managed certificates, so pass `limit` and increase `offset` until a page returns fewer certificates than the limit.

In each certificate, `expiresOn` is the expiration date and `status` is the certificate status. `PENDING_EXPIRATION` means the certificate is near expiration. `EXPIRED` means the certificate has expired. `PENDING_VALIDATION` means domain validation is still open. `PENDING_ISSUANCE` and `PENDING_DEPLOYMENT` mean the certificate is not in service yet. `VALIDATION_TIMED_OUT`, `ISSUANCE_TIMED_OUT`, `DEPLOYMENT_TIMED_OUT`, and `INITIALIZING_TIMED_OUT` mean that step didn't finish. Compare `expiresOn` with the expiration details on the Crypto tab. See [getCertificates](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getCertificates).

Run this check on a schedule, once for each zone. Repeat the call with a higher `offset` until a page is shorter than the limit. The filter lists certificates that expire within 30 days, or whose status is expired, pending expiration, or timed out. On Linux, set the cutoff with `date -u -d '+30 days'`. On macOS, use `date -u -v+30d`.

```
cutoff=$(date -u -d '+30 days' +%Y-%m-%dT%H:%M:%SZ)
curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/certificates?limit=50" \
  --header "Authorization: Bearer $TOKEN" \
  | jq --arg cutoff "$cutoff" '
    .data[]
    | select((.expiresOn != null and .expiresOn <= $cutoff)
        or (.status == "EXPIRED")
        or (.status == "PENDING_EXPIRATION")
        or (.status == "VALIDATION_TIMED_OUT")
        or (.status == "ISSUANCE_TIMED_OUT")
        or (.status == "DEPLOYMENT_TIMED_OUT")
        or (.status == "INITIALIZING_TIMED_OUT"))
    | {hosts, certificateType, status, expiresOn}'
```

## Move to an eCDN Managed Certificate

In Business Manager, switch the hostname on the certificate you already uploaded. See [Update a Managed SSL Certificate](https://help.salesforce.com/s/articleView?id=cc.b2c_update_a_zones_managed_certificate.htm&release=264.0.0&type=5 "Salesforce renews an eCDN managed certificate. Change its certificate authority, validation method, or hostnames, or switch a hostname from a self-managed certificate to an eCDN managed certificate."). Edit the certificate, select **eCDN Managed Certificate**, choose the certificate authority and validation method, and click **Replace Certificate**.

To switch with the CDN Zones API, look up the certificate ID with `getCertificates`, and then call `updateCertificate`. Set `hostname`, set `certificateType` to `automatic`, and set `certificateAuthority` to `lets_encrypt` or `google`. The call replaces the self-managed certificate without downtime. See [eCDN Automatic Certificates](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-automatic-certs.html).

The self-managed certificate keeps serving until the managed certificate is active, so the switch doesn't cause downtime. Keep the hostname's CNAME pointed at eCDN. Keep any validation records you already added, and keep CAA records that allow the certificate authority you select.

When shopper traffic reaches eCDN directly, or a stacked CDN forwards `/.well-known/acme-challenge/` to eCDN over HTTP and does not redirect that path to HTTPS, HTTP validation finishes on its own. You don't add a DNS record for that path. When a stacked CDN doesn't forward that path, or redirects it to HTTPS, use TXT validation and add the DCV delegation CNAME from the certificate row, or from `dcvDelegationRecords`. If no record is shown, contact Support. DNS or HTTP validation still has to finish before the managed certificate is in service.

## Troubleshoot Certificate Renewal

- **Renewal stays in pending validation.** Hostname verification can take up to six hours. If it stays pending, or if `status` is `VALIDATION_TIMED_OUT`, confirm that the TXT or CNAME value shown on the certificate row is in your DNS. If you stack a third-party CDN in front of eCDN, confirm that the HTTP validation path reaches eCDN.
- **CAA records block issuance.** If issuance or renewal fails and you publish CAA records, then confirm that the records include `letsencrypt.org` for Let's Encrypt or `pki.goog` for Google Trust Services, matching the certificate authority that you select.
- **Issuance, deployment, or initialization timed out.** `ISSUANCE_TIMED_OUT`, `DEPLOYMENT_TIMED_OUT`, and `INITIALIZING_TIMED_OUT` mean that step didn't finish. Confirm the validation records.
- **The certificate has expired.** For a self-managed certificate, upload a replacement immediately. See [Update a Self-Managed SSL Certificate](https://help.salesforce.com/s/articleView?id=cc.b2c_update_a_zones_self_managed_certificate.htm&release=264.0.0&type=5 "When your self-managed SSL certificate expires, or you update the hostnames assigned to a self-managed SSL certificate, upload a replacement certificate in Business Manager for B2C Commerce and remap DNS."). If you can't upload a replacement in time, and the hostname is on a proxy zone, switch that hostname to an eCDN managed certificate. Legacy zones don't support eCDN managed certificates. DNS or HTTP validation still has to finish before the new certificate is in service. See [Update a Managed SSL Certificate](https://help.salesforce.com/s/articleView?id=cc.b2c_update_a_zones_managed_certificate.htm&release=264.0.0&type=5 "Salesforce renews an eCDN managed certificate. Change its certificate authority, validation method, or hostnames, or switch a hostname from a self-managed certificate to an eCDN managed certificate.").
- **Open a Support case.** When an eCDN managed certificate has expired, open a Support case right away. Check the validation and CAA records, and don't wait to open the case until that check is finished. Also open a Support case when the certificate stays pending or timed out after the DNS records are correct, or when it is within seven days of expiry.

## Shorter Public Certificate Lifetimes

Publicly trusted TLS certificates have a shorter maximum lifetime, and a shorter window for reusing a domain validation, under the CA/Browser Forum Baseline Requirements. Each limit applies on or after the date shown. A certificate issued earlier keeps the lifetime it was issued with.

| Issued on or after | Maximum lifetime | Domain validation reuse |
| --- | --- | --- |
| March 15, 2026 | 200 days | 200 days |
| March 15, 2027 | 100 days | 100 days |
| March 15, 2029 | 47 days | 10 days |

If you validate with a TXT record and you don't use DCV delegation, repeat that validation on the domain-validation schedule. Add the DCV delegation CNAME so renewal can continue without a new TXT record each time. See [DNS Mapping for eCDN Zones](https://help.salesforce.com/s/articleView?id=cc.b2c_dns_mapping_for_ecdn_zones.htm&release=264.0.0&type=5 "To route a hostname's traffic through its embedded CDN (eCDN) zone, map DNS from your provider to the zone and validate the zone's SSL certificate. Understand the mapping rules, validation methods, and certificate limits before you add or update a certificate.").

If you use a self-managed certificate, upload a replacement on the lifetime schedule. Salesforce renews an eCDN managed certificate when the validation records still allow issuance. Use an eCDN managed certificate unless you pin the certificate, need another certificate authority, or need extended validation.