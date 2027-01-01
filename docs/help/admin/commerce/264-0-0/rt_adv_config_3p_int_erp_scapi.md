---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ec31c940aadb1c608d79e6a1ee5475b175ba16c9c7d13f366ef44f7e1c1613c
title: Configure SCAPI ERP Integration in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_erp_scapi.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 890070e339486e542b74a99c95c5689716bc487d2182ae39524b5d9b70bb9695
description: Integrate B2C Commerce with Point of Sale by using SCAPI to turn on customer data synchronization and unified commerce capabilities. Configure the ERP connection in the Point of Sale CMS with your B2C Commerce SCAPI credentials.
products:
  - Commerce
release: "264"
---
# Configure SCAPI ERP Integration in Point of Sale

Integrate B2C Commerce with Point of Sale by using SCAPI to turn on customer data synchronization and unified commerce capabilities. Configure the ERP connection in the Point of Sale CMS with your B2C Commerce SCAPI credentials.

- B2C Commerce instance with SCAPI enabled
- SLAS client credentials (client ID and client secret). See [Create a SLAS Private Client for SCAPI in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi_slas_client.htm&release=264.0.0&type=5 "Let Point of Sale log in customers and get customer profiles. Create a private SLAS client with the scopes for trusted system access tokens.").
- Account Manager client credentials. See [Create an Account Manager API Client for SCAPI in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi_am_client.htm&release=264.0.0&type=5 "Let Point of Sale search B2C Commerce customers. Create an Account Manager API client with the Salesforce Commerce API role and customer list scopes.").

1. In CMS, go **Store Management** | **Integrations** | **ERP Configuration**.
2. In the **ERP Service Name** field, select **SFCC\_SCAPI**.
3. Fill out the required fields.
    
      
    | Field | Description | Example |
    | --- | --- | --- |
    | **Endpoint URL** | Your B2C Commerce SCAPI base URL | https://kv7kzm78.api.commercecloud.salesforce.com |
    | **Organization ID** | Your B2C Commerce organization identifier | f\_ecom\_zaah\_004 |
    | **Account ID** | Your B2C Commerce site ID | RefArch |
    | **Customer List ID** | The customer list identifier for your site | RefArch |
    | **Consumer Key** | SLAS authentication client ID | <uuid> |
    | **Consumer Secret** | SLAS authentication client secret (encrypted) | •••••• |
    | **Admin User** | Account Manager client ID for authentication | <uuid> |
    | **Admin Password** | Account Manager client secret for authentication (encrypted) | •••••• |
    | **Domain** | Account Manager authentication server host | account.demandware.com |
4. Save your changes.

If customer search doesn't work, see [Troubleshoot SCAPI Customer Search in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi_troubleshoot.htm&release=264.0.0&type=5 "When customer search doesn't work after you set up SCAPI, test the Account Manager and SLAS tokens, and verify the endpoint URL in Point of Sale CMS.").

- **[Create an Account Manager API Client for SCAPI in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi_am_client.htm&release=264.0.0&type=5)**  
    Let Point of Sale search B2C Commerce customers. Create an Account Manager API client with the Salesforce Commerce API role and customer list scopes.
- **[Create a SLAS Private Client for SCAPI in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi_slas_client.htm&release=264.0.0&type=5)**  
    Let Point of Sale log in customers and get customer profiles. Create a private SLAS client with the scopes for trusted system access tokens.
- **[Troubleshoot SCAPI Customer Search in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi_troubleshoot.htm&release=264.0.0&type=5)**  
    When customer search doesn't work after you set up SCAPI, test the Account Manager and SLAS tokens, and verify the endpoint URL in Point of Sale CMS.