---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f3aa772574633af694f7379ad55e97133a7009fbacb3f4a3c515d2b4a620244
title: Salesforce Connect Cross-Org Adapter Legacy Authentication Is Being Retired (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sf_connect_xorg_legacy_auth_retiring_ru.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_connect_xorg_legacy_auth_retiring_ru.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 377010fbf3a6ca571c495cb049b4e1cf2f3a598ee46a59105a3cb8e9cebd814a
description: The password and OAuth 2.0 authentication methods for the Salesforce Connect cross-org adapter are being retired. These authentication methods rely on the SOAP login() call, which is being retired. The cross-org adapter now supports named credentials for authentication. Migrate any cross-org adapter external data sources to use named credentials, a more robust and secure authentication method.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Connect Cross-Org Adapter Legacy Authentication Is Being Retired (Release Update)

The password and OAuth 2.0 authentication methods for the Salesforce Connect cross-org adapter are being retired. These authentication methods rely on the SOAP login() call, which is being retired. The cross-org adapter now supports named credentials for authentication. Migrate any cross-org adapter external data sources to use named credentials, a more robust and secure authentication method.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all orgs) in Enterprise, Performance, Unlimited, and Developer editions.

**When:** The cross-org adapter legacy authentication methods are being retired in Spring ’27. To avoid disruption, migrate any cross-org adapter data sources to named credentials authentication.

To get the major-release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com), search for your My Domain name or instance, and then click the maintenance tab.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**.

#### See Also

- [_Salesforce Help_: Define an External Data Source for Salesforce Connect Cross-Org Adapter](https://help.salesforce.com/s/articleView?id=platform.xorg_add_external_data_source.htm&type=5&language=en_US)
- [_Knowledge Article_: Platform SOAP API login() Retirement](https://help.salesforce.com/s/articleView?id=005132110&type=1&language=en_US)