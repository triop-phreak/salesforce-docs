---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d43b7a778bc680391bb5ca226e4ac7676cc37cf0952023885d6eb55ae9fc408
title: Create a SLAS Private Client for SCAPI in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_erp_scapi_slas_client.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi_slas_client.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acb353e154364d9846d8c0f07885894641b92919e44cce796f8b98d1d7ab99ed
description: Let Point of Sale log in customers and get customer profiles. Create a private SLAS client with the scopes for trusted system access tokens.
products:
  - Commerce
release: "264"
---
# Create a SLAS Private Client for SCAPI in Point of Sale

Let Point of Sale log in customers and get customer profiles. Create a private SLAS client with the scopes for trusted system access tokens.

Point of Sale uses a Shopper Login and API Access Service (SLAS) [trusted system access token](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getTrustedSystemAccessToken) for customer login and customer profile lookup. The easiest way to create a SLAS client is in the SLAS Admin UI.

1. Log in to the SLAS Admin UI with your Account Manager credentials.
2. In the top navigation, click **Clients**, and then click **Add Client**.
3. Click **Choose Tenant**, and select a B2C Commerce instance.
4. For **Which App Type will be used**, select **BFF or Web App**.
    
    The BFF or Web App type creates a private client.
5. In the **Scopes** field, enter `sfcc.shopper-standard sfcc.ts_ext_on_behalf_of sfcc.shopper-myaccount`.
6. In the **Channels** field, enter your sites, such as RefArch RefArchGlobal SiteGenesis.
7. Click **Submit**.
    
    The generated client secret appears at the top of the results page.
8. Copy the client secret, and save it in a secure location.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)
    
    Important For security reasons, the SLAS Admin UI shows the secret only once.

Next, configure the SCAPI ERP integration in Point of Sale CMS. See [Configure SCAPI ERP Integration in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi.htm&release=264.0.0&type=5 "Integrate B2C Commerce with Point of Sale by using SCAPI to turn on customer data synchronization and unified commerce capabilities. Configure the ERP connection in the Point of Sale CMS with your B2C Commerce SCAPI credentials.").

For more information on SLAS clients, see [Authorization for Shopper APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html) in the B2C Commerce API guide.