---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01208f9139da513b28639958a35e1ac5083ac85d95746209289f73def1b4b9e7
title: Configure Identity Providers (IdP) for SSO in Own Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_fedramp_config_identity_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_config_identity_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fcaaf28e0dc17169c81d9c9d38ec9cb440450840916f2727a5eb4e465e2fb55
description: Customers can configure their own authentication using managed identity providers. The Own Government Cloud platform supports Azure IdP, Okta IdP, and Salesforce IdP. We recommend that Master Administrators follow the configuration instructions for their provider.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Configure Identity Providers (IdP) for SSO in Own Government Cloud

Customers can configure their own authentication using managed identity providers. The Own Government Cloud platform supports Azure IdP, Okta IdP, and Salesforce IdP. We recommend that Master Administrators follow the configuration instructions for their provider.

- **[Configure Azure IdP for FedRAMP Single Sign-on](https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_azure_idp.htm&release=264.0.0&type=5)**  
    Instead of relying on local authentication for passwords and security policies, users may set their own authentication using a managed Identity Provider. Azure single sign-on is supported using SAML 2.0 authentication.
- **[Configure Okta IdP for FedRAMP Single Sign-on](https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_okta_idp.htm&release=264.0.0&type=5)**  
    Users can set their own authentication using a managed Identity Provider instead of relying on local authentication for passwords and security policies. Okta single sign-on is supported using SAML 2.0 authentication.
- **[Configure Salesforce IdP for FedRAMP Single Sign-on](https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_configure_salesforce_idp.htm&release=264.0.0&type=5)**  
    To configure Salesforce as your identity provider while using single sign on, configure the appropriate settings for your app integration.