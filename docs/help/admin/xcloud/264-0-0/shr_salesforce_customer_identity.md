---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7c709926c9ef4b86194468f099d4ab79d6a7e08c586c5df706e5da4fe407a87
title: Review Salesforce Customer Identity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_salesforce_customer_identity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_salesforce_customer_identity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e50f66a4d5ad04d7798e2d155dba219f28f45ba132385f207d93d825947564a5
description: Learn about Salesforce customer identity.
products:
  - Security
release: "264"
---
# Review Salesforce Customer Identity

Learn about Salesforce customer identity.

- **[Control Authorization with Custom Profiles and Roles Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_control_authorization_with_custom_profiles_and_roles.htm&release=264.0.0&type=5)**  
    This control requires Salesforce admins to clone the standard "External Identity User" profile to create a custom version.
- **[Control User Access to Your Experience Cloud Site Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_control_user_access_to_your_experience_cloud_site.htm&release=264.0.0&type=5)**  
    This control involves explicitly adding specific Profiles or Permission Sets to the "Members" section of a site’s Administration settings to define exactly which user groups are authorized to log in.
- **[Salesforce Customer Identity: Passwordless Login Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_salesforce_customer_identity_passwordless_login.htm&release=264.0.0&type=5)**  
    This control lets an org replace the generic Salesforce verification screen with a custom-branded page that handles the passwordless login.
- **[Self-Registration Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_self_registration.htm&release=264.0.0&type=5)**  
    This control involves deactivating the self-registration feature and its associated Visualforce components to make sure that new site members can only be added through an authorized, administrator-led invitation process.
- **[Single Sign-On for Salesforce Customer Identity Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_single_sign_on_for_salesforce_customer_identity.htm&release=264.0.0&type=5)**  
    This enables Federated Authentication (SAML or OpenID Connect), allowing customers to use a single, trusted set of credentials from an external identity provider (IdP) to access multiple Salesforce sites and integrated applications.
- **[Headless Identity for Customers and Partners Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_headless_identity_for_customers_and_partners.htm&release=264.0.0&type=5)**  
    Secures the backend API handshake for custom login UIs.
- **[Embedded Login Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_embedded_login.htm&release=264.0.0&type=5)**  
    Embedded Login is a legacy feature that lets you put a login form directly on an external webpage using a small piece of JavaScript.