---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8970a0a3d922ba2f18d286023ac1944b01cf852ad8749d490002e84f7e53a220
title: Troubleshoot SCAPI Customer Search in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_erp_scapi_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04cb3f029c112bfda10605ea36f57885e1417cc6642626799633722be22b48bd
description: When customer search doesn't work after you set up SCAPI, test the Account Manager and SLAS tokens, and verify the endpoint URL in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Troubleshoot SCAPI Customer Search in Point of Sale

When customer search doesn't work after you set up SCAPI, test the Account Manager and SLAS tokens, and verify the endpoint URL in Point of Sale CMS.

Point of Sale uses the Account Manager access token for customer search. To find the cause of a customer search issue, test the Account Manager token, the SCAPI base URL, and the SLAS token.

1. In Postman, request an Account Manager access token.
    
    For the scope, use your realm and instance. For example, if your organization ID is `f_ecom_zzzz_001`, use `SALESFORCE_COMMERCE_API:zzzz_001`.
    
    ```
    curl --location 'https://account-pod5.demandware.net/dwsso/oauth2/access_token' \
    --header 'Content-Type: application/x-www-form-urlencoded' \
    --header 'Authorization: Basic ••••••' \
    --data-urlencode 'grant_type=client_credentials' \
    --data-urlencode 'scope=SALESFORCE_COMMERCE_API:{realm}_{instance}'
    ```
    
    A successful response looks like this example.
    
    ```
    {
       "access_token": "eyJhbGciOiJSUzI1NiIs...",
       "expires_in": 1800,
       "refresh_expires_in": 0,
       "token_type": "Bearer",
       "not-before-policy": 0,
       "scope": "mail sfcc.customerlists.rw roles tenantFilter sfcc.customerlists SALESFORCE_COMMERCE_API:{realm}_{instance}"
    }
    ```
    
    An error response looks like this example.
    
    ```
    {
       "error": "unauthorized_client",
       "error_description": "Unexpected error when authenticating client"
    }
    ```
2. Verify that the SCAPI base URL in Point of Sale CMS matches the URL that you tested.
    1. In Point of Sale CMS, select **Integrations** | **ERP Configuration**.
    2. Compare the **Endpoint URL** field with the tested URL.
        
        The base URL uses the format `https://{short-code}.api.commercecloud.salesforce.com/`, such as `https://sandbox-001.api.commercecloud.salesforce.com` or `https://kv7kzm78.api.commercecloud.salesforce.com`.
        
        For the ERP Configuration fields, see [Configure SCAPI ERP Integration in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi.htm&release=264.0.0&type=5 "Integrate B2C Commerce with Point of Sale by using SCAPI to turn on customer data synchronization and unified commerce capabilities. Configure the ERP connection in the Point of Sale CMS with your B2C Commerce SCAPI credentials.").
3. In Postman, request a SLAS trusted system token.
    
    For `channel_id`, use your site ID.
    
    ```
    curl --location 'https://{short-code}.api.commercecloud.salesforce.com/shopper/auth/v1/organizations/{organization-id}/oauth2/trusted-system/token' \
    --header 'Content-Type: application/x-www-form-urlencoded' \
    --header 'Authorization: ••••••' \
    --data-urlencode 'grant_type=client_credentials' \
    --data-urlencode 'hint=ts_ext_on_behalf_of' \
    --data-urlencode 'login_id={customer-email}' \
    --data-urlencode 'idp_origin=ecom' \
    --data-urlencode 'channel_id={site-id}'
    ```