---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e49294bf798e67a69cb94e37ba0cbc06f6b514afcb65974c3a6e5153fb73ca99
title: Manage CDN Security and Certificate Configurations with CDN Zone APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_manage_cdn_security_and_cert_zone_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_manage_cdn_security_and_cert_zone_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1db4c6ff564b930d04ac46bada03d8aa61f165fd8ace1fdd90bfa313ab70545b
description: The CDN Zone APIs now support security and certificate configurations.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage CDN Security and Certificate Configurations with CDN Zone APIs

The CDN Zone APIs now support security and certificate configurations.

Security settings support includes get and set actions for:

- HSTS
- Firewall security level
- TLS 1.3
- WAF enable and disable
- Always Use HTTPS

Certificate support includes get, add, and update a certificate, and validate a custom hostname. You can use the API to automate certificate management, and restart validation of a custom hostname by triggering the validation of the hostname.

#### See Also

- [CDN Zones](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones.html)
- [getSecuritySettings](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=getSecuritySettings)
- [updateSecuritySettings](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=updateSecuritySettings)
- [getCertificates](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=getCertificates)
- [addCertificateForZone](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=addCertificateForZone)