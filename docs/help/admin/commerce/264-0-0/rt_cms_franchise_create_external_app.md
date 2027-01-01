---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fb28985f15ed86b37ad3265b278e632b11e40c3590623e977b3d8ade2150ffa
title: Create an External Client App for Merchant APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_franchise_create_external_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_create_external_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8d657a9cba84955200727955657d8d1286105d1e713938efd8f32da51f506d7
description: To call Merchant APIs, create an external client app in your Salesforce org. The app provides the client ID and client secret that you use to get an access token.
products:
  - Commerce
release: "264"
---
# Create an External Client App for Merchant APIs

To call Merchant APIs, create an external client app in your Salesforce org. The app provides the client ID and client secret that you use to get an access token.

Create one external client app for corporate use. If franchises call Merchant APIs, create a separate app for each franchise so that you can restrict each client ID to its own franchise group.

1. In your Salesforce org, create an external client app, and configure its scopes and OAuth settings. For the full steps, see the [external API access guide for Hyperforce users](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/external-api-access-guide-for-hyperforce-users.html).
2. In Salesforce Setup, open **External Client App Manager**, and click the app name.
3. Open the app settings, and copy the consumer key and consumer secret.
    
    The consumer key is the client ID. The consumer secret is the client secret.
4. Use the client ID and client secret to request an OAuth access token. Include the token in your Merchant API calls.

Until you turn on External API Access Enforcement and provision the client ID in the CMS, the client ID has full access to all Merchant APIs. To restrict access, see [Configure External Client Access in the CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_configure_api_access.htm&release=264.0.0&type=5 "Turn on External API Access Enforcement, and then assign each external client app's client ID a corporate or franchise scope. A franchise-scoped client ID can access only the stores in its franchise group.").

#### See Also

- [_Salesforce Help:_ Manage Franchises in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_manage_franchises.htm&release=264.0.0&type=5 "Franchise management in Point of Sale enables centralized oversight of corporate-owned and franchise stores while granting franchise operators controlled access to their specific locations.")