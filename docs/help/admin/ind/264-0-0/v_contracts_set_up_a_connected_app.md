---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f4b6f8e3d83398cc264a5774c8303a9043872242cd480574fdd518558c56c6a
title: Set Up a Connected App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_a_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_a_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 291287036fc02c7fdaed673019fdd582f4140e0358ac7541b8d111e97b581061
description: You must set up a connected app first in order to allow guest users to download PDFs.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up a Connected App

You must set up a connected app first in order to allow guest users to download PDFs.

1. From Setup, enter External Client Apps in the Quick Find box, then select **Settings** in the External Client App section.
2. Turn on **Allow creation of connected apps**, if it's off.
3. Click **App Manager**.
4. Click **New Connected App**.
5. In the **Connected App Name** field, enter a name for your app (Example: ContentDistributionForGuest).
6. In the **Contact Email** field, enter the contact email for your app.
7. In the **API(Enable OAuth Settings)** section, select **Enable OAuth Settings** checkbox.
8. In the **Callback URL** field, enter <YourDomain>/services/authcallback/<EndPointName>. Example: https://vlocity.my.salesforce.com/services/authcallback/ContentDistributionForGuest.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    The callback URL for your connected app must be the same as the callback URL for your Auth. provider.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_tip.png)
    
    Tip
    
    To find your domain name, go to Settings. In the Quick Find box, enter **domains**. Click **domains** and copy the URL in the row.
9. From the **Available OAuth Scopes** column, select and add the following scopes:
    
    - **Manage user data via APIs (api)**
    - **Perform requests on your behalf at any time (refresh\_token, offline\_access)**
    - **Full access (full)**
10. Click **Save**.