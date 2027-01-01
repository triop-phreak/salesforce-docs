---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e771c75325861c8fbedafe604a64a0f85071efa7749ff18b76f0dd340f01c47
title: Upgrade to OAuth Security for Your Salesforce External Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_integrate_salesforce_external_oauth.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_salesforce_external_oauth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aad2e6ed5b31c53155a0304965d1c45139ce26034635f653df549cadf108ef2e
description: Increase data security by using OAuth 2.0 authentication with your Salesforce external input and output connectors. The SOAP login() API isn't supported after v64. To maintain data sync, you must upgrade all existing Salesforce external connections to use OAuth before the Winter ‘27 release.
products:
  - Cross Cloud
release: "264"
---
# Upgrade to OAuth Security for Your Salesforce External Connections

Increase data security by using OAuth 2.0 authentication with your Salesforce external input and output connectors. The SOAP login() API isn't supported after v64. To maintain data sync, you must upgrade all existing Salesforce external connections to use OAuth before the Winter ‘27 release.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic. CRM Analytics is available for an extra cost in Enterprise, Performance, and Unlimited editions.

**How:**

1. In Salesforce setup, configure an External Client App (ECA) for OAuth authentication.
2. In your Salesforce external connections, select the OAuth authentication type.
3. Add the **Client ID** and **Client Secret** values in the connection settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Salesforce external input and output connectors using the **Username**, **Password**, and **Service URL** settings cease to function after October 27—31, 2026. Until then, data syncs for existing connections still work with warnings in the job logs. After support ends, the data syncs fail.

#### See Also

- [_Salesforce Help_: Salesforce External Connections](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_external_settings.htm&language=en_US)
- [_Salesforce Help_: Salesforce Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_salesforce.htm&language=en_US)
- [_Salesforce Help_: SOAP API login() Call in SOAP API Versions 31.0 Through 64.0 Is Being Retired (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_soap_login_retirement.htm&release=264&language=en_US)