---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65072d8257f28eb123339fc4e16ba6be75afe370661640657aea083487353019
title: Configure External Client Access in the CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_franchise_configure_api_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_configure_api_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96902b23313b7fbd2c3e2a9f72882a36af71877f48733c51118e7fdc265d61f5
description: Turn on External API Access Enforcement, and then assign each external client app's client ID a corporate or franchise scope. A franchise-scoped client ID can access only the stores in its franchise group.
products:
  - Commerce
release: "264"
---
# Configure External Client Access in the CMS

Turn on External API Access Enforcement, and then assign each external client app's client ID a corporate or franchise scope. A franchise-scoped client ID can access only the stores in its franchise group.

Create an external client app for each corporate or franchise client. Have the client ID (consumer key) of each app available. See [Create an External Client App for Merchant APIs](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_create_external_app.htm&release=264.0.0&type=5 "To call Merchant APIs, create an external client app in your Salesforce org. The app provides the client ID and client secret that you use to get an access token.").

1. In the CMS, go to **Store Management | Store Settings | System | Rollout**, and turn on **External API Access Enforcement Enabled**.
    
    If you don't turn on this setting, the client ID of every external client app has full access to Merchant APIs.
2. Save your changes.
3. Go to **Integrations | API Integrations**.
4. Enter the client ID of the external client app.
5. Select the scope for the client ID.
    - **Corporate**: The client ID can access data for all stores.
    - **Franchise**: The client ID can access data only for the stores in one franchise group. Select the franchise group.
6. Add the client ID.

After you turn on External API Access Enforcement, Merchant APIs return an External API permission denied error for any client ID that you haven't provisioned. For a provisioned client ID, the response depends on its scope. For example, a call to `GET /merchant/v1/stores` returns these results.

- For a franchise-scoped client ID, the response lists only the stores in that franchise group.
- For a corporate-scoped client ID, the response lists all stores.

#### See Also

- [_Salesforce Help:_ Manage Franchises in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_manage_franchises.htm&release=264.0.0&type=5 "Franchise management in Point of Sale enables centralized oversight of corporate-owned and franchise stores while granting franchise operators controlled access to their specific locations.")