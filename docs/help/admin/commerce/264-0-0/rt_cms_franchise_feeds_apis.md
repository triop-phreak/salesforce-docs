---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31d261f760ba0a9def167f3270059b0568e928b7237e270eb6a8dc12c72afd39
title: Feeds and APIs for Franchises
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_franchise_feeds_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_feeds_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c8ce92f9819c535ebf972b079b7879901a7b39f7d031bb710b63cdd11255ded
description: Franchise admins can manage store associates through feeds and Merchant APIs. Point of Sale limits feeds to the stores in the admin's franchise group. To limit Merchant APIs, restrict each client ID to a franchise group.
products:
  - Commerce
release: "264"
---
# Feeds and APIs for Franchises

Franchise admins can manage store associates through feeds and Merchant APIs. Point of Sale limits feeds to the stores in the admin's franchise group. To limit Merchant APIs, restrict each client ID to a franchise group.

Corporate and franchise admins can manage store associates in the CMS, in manual or scheduled feeds, or through Merchant APIs. Feeds and Merchant APIs suit bulk operations and automated workflows.

## Merchant APIs

Merchant APIs, also called POS APIs, help you complete daily operations. Merchant APIs are available for:

- CMS user management
- Inventory management
- Product management
- Promotion management
- Store associate management

To call a Merchant API, create an external client app in your Salesforce org. The app provides a client ID and client secret. Use them to request an OAuth access token, and then include that token in your API calls.

## Restrict Access for Franchises

By default, the client ID and secret from an external client app have full access to all Merchant APIs. If franchises manage their own store associates through APIs, restrict each franchise's client ID to the stores in its franchise group. To restrict access, turn on External API Access Enforcement and assign a scope to each client ID in the CMS.

- **[Franchise Validations for Feeds](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_feed_validations.htm&release=264.0.0&type=5)**  
    When a franchise admin uploads a feed, Point of Sale processes records only for stores that belong to the admin's franchise group.
- **[Create an External Client App for Merchant APIs](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_create_external_app.htm&release=264.0.0&type=5)**  
    To call Merchant APIs, create an external client app in your Salesforce org. The app provides the client ID and client secret that you use to get an access token.
- **[Configure External Client Access in the CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_configure_api_access.htm&release=264.0.0&type=5)**  
    Turn on External API Access Enforcement, and then assign each external client app's client ID a corporate or franchise scope. A franchise-scoped client ID can access only the stores in its franchise group.

#### See Also

- [_Salesforce Help:_ Manage Franchises in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_manage_franchises.htm&release=264.0.0&type=5 "Franchise management in Point of Sale enables centralized oversight of corporate-owned and franchise stores while granting franchise operators controlled access to their specific locations.")