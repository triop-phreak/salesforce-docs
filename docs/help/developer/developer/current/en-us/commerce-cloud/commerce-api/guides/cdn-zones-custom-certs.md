---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 048ee2cb71a47c0b32d17ed63cf0ec67d22da8877e4f85c62c442b3eb776802c
title: eCDN Custom Certificates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/cdn-zones-custom-certs.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-custom-certs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b767b4bf5fca5e91a1abde9de7febc35ed4fcc878db6ef1fff7c7dea0e84c14b
products:
  - B2C Commerce
---
# eCDN Custom Certificates

Upload a self-managed certificate with the CDN Zones API when no custom SSL certificate is installed on the development, staging, or production POD, or when the POD certificate doesn't cover the hostname. Create the zone first. See [Storefront Zone Creation](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones.md#storefront-zone-creation).

A zone can contain one or more hostnames. After you create the zone, certify each hostname. For an eCDN managed certificate, see [eCDN Automatic Certificates](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-automatic-certs.md). For the Business Manager upload, see [Add a Self-Managed SSL Certificate for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_add_self_managed_ssl_certificates.htm&language=en_US&type=5).

For renewal timing and expiration checks, see [eCDN Certificate Lifecycle for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_certificate_lifecycle.htm&language=en_US&type=5).

**important:** For a certificate that covers multiple hostnames, and for a wildcard certificate, upload the same certificate once for each hostname.

## Format a Self-Managed Certificate

Format the certificate and key as PEM, with newlines represented by the `\n` character.

**Mac or Linux.** Use a shell command like:

```bash
cat cert.crt | perl -pe 's/\r?\n/\\n/g'
```

**Windows PowerShell.** Use a command like:

```powershell
(Get-Content -path C:\path\to\cert-file.crt -Raw ) -replace ('\r?\n','\n')
```

This command handles either Windows (CR LF) or Unix (LF) line endings.

**Windows GUI.** Windows Notepad can't replace line endings. Use a third-party editor such as [Notepad++](https://notepad-plus-plus.org).

1. Open each certificate and key file in Notepad++, and note the line ending.

   ![Notepad++ status bar showing Unix (LF) line endings for a certificate file](https://developer.salesforce.com/docs/media/commerce-api/ecdn-notepad-line-ending.png)

2. Select **Search** > **Replace**.
3. In **Find what**, enter the character for the line ending:
   - Enter `\n` if the file has Unix (LF) line endings.
   - Enter `\r\n` if the file has Windows (CR LF) line endings.
4. In **Replace with**, enter `\\n`.
5. In **Search Mode**, select **Extended (\n, \r, \t, \0, \x...)**.
6. Click **Replace All**. If you have multiple certificate or key files open, click **Replace All in All Opened Documents**.

   ![Notepad++ Replace dialog with Extended search mode selected and newline characters in Find what and Replace with](https://developer.salesforce.com/docs/media/commerce-api/ecdn-notepad-replace.png)

## Upload a Custom Certificate

For each hostname, upload the certificate with [addCertificateForZone](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=addCertificateForZone). Pass the hostname, the certificate, and the private key. Set `certificateType` explicitly. `addCertificateForZone` and `updateCertificate` use `custom` when you omit it. Business Manager also selects **Self-Managed Certificate** on **New Certificate**. To request an eCDN managed certificate instead, set `certificateType` to `automatic`. See [eCDN Automatic Certificates](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-automatic-certs.md).

```bash
curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/certificates" \
  --request 'POST' \
  --header "Authorization: Bearer $TOKEN" \
  --header 'Content-Type: application/json' \
  --data '{
    "hostname": "www.mystore.com",
    "certificateType": "custom",
    "certificate": "-----BEGIN CERTIFICATE-----\\n...\\n-----END CERTIFICATE-----\\n",
    "privateKey": "-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----\\n"
  }'
```

Repeat the upload for each hostname. You can send the same certificate and key each time.

## Renew a Custom Certificate

Renew a self-managed certificate on a development, staging, or production zone when the certificate expires or when the hostnames on it change. Managed certificates are renewed automatically. See [Add a Managed SSL Certificate for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_add_managed_ssl_certificates.htm&language=en_US&type=5) and [eCDN Automatic Certificates](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-automatic-certs.md).

You can renew in Business Manager or with the API. For the Business Manager path, see [Update a Self-Managed SSL Certificate](https://help.salesforce.com/s/articleView?id=cc.b2c_update_a_zones_self_managed_certificate.htm&language=en_US&type=5).

1. Obtain a new certificate from your certificate authority.
2. Retrieve the zone ID with [getZonesInfo](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getZonesInfo): `GET /zones/info`. Use this call for development, staging, and production. Don't limit it to staging.
3. Retrieve the certificate ID with [getCertificates](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getCertificates): `GET /zones/{zoneId}/certificates`.
4. Update that certificate once for each custom hostname with [updateCertificate](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=updateCertificate): `PATCH /zones/{zoneId}/certificates/{certificateId}`.
