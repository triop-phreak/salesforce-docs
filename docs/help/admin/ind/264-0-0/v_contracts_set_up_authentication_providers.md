---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3b0b382636837d1a55d1226359e6fb51ef7a06652c0b7e651047f84ac34a075
title: Set Up Authentication Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_authentication_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_authentication_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb27b362af2397256f9d4c6eeb0084d47f6741ea8c95bf82f45315628d2b2d0f
description: Now that you set up the connected app, you can set up the authentication providers.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up Authentication Providers

Now that you set up the connected app, you can set up the authentication providers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

To find your **Consumer Key** and **Consumer Secret**, use the App Manager to view your connected app details.

![The ​Consumer Key​ and ​Consumer Secret​​ on the Manage Connected Apps page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/consumerkeyconsumersecret2.png)

1. In Setup, in the Quick Find box, enter **Identity**.
2. Click **Auth. Providers**.
3. Click **New**.
4. For **Provider Type**, select **Salesforce**.
5. In the **Name** field, enter the name of the auth. provider.
6. In the **URL Suffix** field, enter the same name.
7. In the **Consumer Key** field, enter the consumer key.
8. In the **Consumer Secret** field, enter the consumer secret.
9. In the **Default Scopes** field, enter **api refresh\_token full**.
10. Click **Save**.
11. Click the name of Auth. Provider to look at the provider details page.
12. In the **Salesforce Configuration** section, check the callback URL. This must be the same callback URL that you set up in your connected app. If it's different, you receive an authentication error when you set up named credentials.