---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e7f16b3f2e58259db488413ffa607458ed05243e2c873ccc35d90fa8deff682
title: Use New Access Token Format for API Clients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_sandbox_w8442373_ods_access_token_mjb.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_sandbox_w8442373_ods_access_token_mjb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc0e83c32e05ca98cc6e8e9e7d8561c6f18900636a37a824c5c5c46de8e0d64c
description: API Client ID configuration for On-Demand Sandbox clients now uses JSON Web Token (JWT) as the Access Token Format.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use New Access Token Format for API Clients

API Client ID configuration for On-Demand Sandbox clients now uses JSON Web Token (JWT) as the Access Token Format.

**Why:** To reduce latency and improve Account Manager performance, our supported authentication methods now use JSON Web tokens (JWTs) for API server authentication. Using JWTs replaces the use of opaque tokens (UUIDs). This change requires updating Access Token Format settings for existing On-Demand Sandbox API clients from UUID to JWT.

**How:** For information about API Client settings, see [Configure an API Client](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-get-started-sandboxes.html). To change the Access Token Format setting for any On-Demand Sandbox API Client using a `UUID` setting:

1. Log into Account Manager.
2. Click **API Client**.
    
    The API Clients page shows a list of API clients.
3. Click an existing On-Demand Sandbox API client.
    
    The API Client page for the selected client opens.
4. Locate the OpenID Connect section.
5. For any client using an Access Token Format setting of UUID, change the setting to JWT.

Account Manager uses the JWT setting when you add any new On-Demand Sandbox API clients. For instructions on how to add API clients, see [Add an API Client](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&type=5&language=en_US).