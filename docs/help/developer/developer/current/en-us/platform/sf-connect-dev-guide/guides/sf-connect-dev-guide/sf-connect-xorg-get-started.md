---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbb4dd98658ca47d71487ff45d04dc3a80026b7803dc71419d7cc3213396e3b9
title: Get Started with the Salesforce Connect Cross-Org Adapter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/sf-connect-dev-guide/guides/sf-connect-dev-guide/sf-connect-xorg-get-started.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 435df49b60f7e8f34b7511d2e1404a7f89cf79e8e1399159466c308b759db88b
products:
  - Salesforce Platform
---

# Get Started with the Salesforce Connect Cross-Org Adapter

The cross-org adapter for Salesforce Connect provides real-time, zero-copy access to data in another Salesforce org. Remote records appear as external objects in the subscriber org in list views, related lists, flows, and reports with no ETL infrastructure, no sync jobs, and no local copy of the data.

This guide walks you through a real use case example with a fictional company called Acme. Acme’s service team works in their Salesforce org and must view customer orders from a different order management org without switching applications.

If you already built an integration using the cross-org adapter, and you used one of the legacy authentication modes (password authentication or legacy OAuth 2.0), see [Migrate Cross-Org Adapter Auth to Named Credentials Before Spring ’27](https://help.salesforce.com/s/articleView?id=005391136&type=1). Support for these legacy authentication methods ended as of Summer ’26. All new cross-org connections must use named credentials by Spring ’27.

**See Also**

- _Named Credentials Developer Guide:_ [Get Started with Named Credentials](https://developer.salesforce.com/docs/platform/named-credentials/guide/get-started.html)
- _Salesforce Help:_ [Access Data in Another Salesforce Org with the Cross-Org Adapter for Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.salesforce_connect_xorg.htm&type=5)
- _Salesforce Help:_ [Cross-Org Adapter for Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.xorg_adapter_about.htm&type=5)
- _Knowledge Article:_ [Platform SOAP API login() Retirement & New Security Requirements](https://help.salesforce.com/s/articleView?id=005132110&type=1)
- _Knowledge Article:_ [Migrate Cross-Org Adapter Auth to Named Credentials Before Spring ’27](https://help.salesforce.com/s/articleView?id=005391136&type=1)
