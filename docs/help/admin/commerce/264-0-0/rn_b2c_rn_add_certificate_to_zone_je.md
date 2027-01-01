---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b1c481732a77adaabfe9538e3cf59094aca4cc270f6864993117e1eb76594b6
title: Verify Host Name Ownership with a TXT Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_add_certificate_to_zone_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_add_certificate_to_zone_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4a1bc59f14a391f316d1fd78a7ffd22ef3fd125cf12efe4fef4ae4cc175bced
description: When you create a zone and after you upload a custom host name certificate, you’re now required to verify ownership using a TXT record. The verification record is displayed in Business Manager after uploading the certificate. You create a TXT record in your DNS portal.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Verify Host Name Ownership with a TXT Record

When you create a zone and after you upload a custom host name certificate, you’re now required to verify ownership using a TXT record. The verification record is displayed in Business Manager after uploading the certificate. You create a TXT record in your DNS portal.

How: In Business Manager, go to **Administration** | **Embedded CDN Settings** and use the zone creation workflow and your DNS portal to generate the TXT record and verify the host name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Self-signed certificates are not supported. See this [Knowledge Article](https://help.salesforce.com/s/articleView?id=000359284&type=1&language=en_US).

#### See Also

- [Compatibility Mode Changes](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/admin/b2c_configure_the_embedded_cdn.html)