---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e88d22f71ca2c286920628a6e579de22584c617d8dfbbff954f7fae6f7751db1
title: Review Single Sign-On Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_single_sign_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_single_sign_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63f68bf4cc9a3bfb992ed2477abe50815b248c50374735aac227ef267b769476
description: Single Sign-On (SSO) is a foundational security control in Salesforce that enables centralized, enterprise-grade identity management while reducing reliance on local credentials.
products:
  - Security
release: "264"
---
# Review Single Sign-On Controls

Single Sign-On (SSO) is a foundational security control in Salesforce that enables centralized, enterprise-grade identity management while reducing reliance on local credentials.

Single Sign-On (SSO) is a foundational security control in Salesforce that enables centralized, enterprise-grade identity management while reducing reliance on local credentials. Salesforce supports multiple SSO deployment models, including acting as a service provider, an identity provider, or both through identity provider chaining and cross-org trust relationships.

Properly implemented, SSO strengthens access security by enforcing consistent password standards, multi-factor authentication (MFA), session assurance, and conditional access policies across Salesforce and integrated systems. When SSO is missing or misconfigured, companies experience increased risk of credential compromise, unauthorized access, lateral movement, and reduced visibility into identity posture.

Security Health Review uses configuration signals to assess SSO posture against Salesforce best practices, identifying critical security and business risks.

- **[Supported SSO Scenarios: Salesforce as the Service Provider Control (Relying Party)](https://help.salesforce.com/s/articleView?id=xcloud.shr_sso_scenarios_salesforce_as_the_service_provider.htm&release=264.0.0&type=5)**  
    Enables users to authenticate to Salesforce with an external enterprise identity provider (IdP), centralizing authentication and access controls.
- **[Supported SSO Scenarios: Salesforce as Identity Provider Control (OpenID Connect or SAML)](https://help.salesforce.com/s/articleView?id=xcloud.shr_sso_scenarios_salesforce_as_the_identity_provider.htm&release=264.0.0&type=5)**  
    Allows Salesforce to act as the central identity authority for authenticating users to downstream applications.