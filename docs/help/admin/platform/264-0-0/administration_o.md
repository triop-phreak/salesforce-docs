---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5c85c52aced294773f5a17ade3000e39a59025b0958093a150877566ffe137a
title: Own from Salesforce Administration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/administration_o.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.administration_o.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aba97d830937ddf82cb9c637325483022a642225e4ca0932ba45d2ec70ffe741
description: Own from Salesforce provides identity and access management, security, and other settings for Anonymize, Archive, Backup and Recover, Discover, and Seed. Manage global settings such as single sign on (SSO), multi-factor authentication (MFA), and role based access controls (RBAC). You can also access settings that help you respond to data privacy requests, manage your users, and more.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Own from Salesforce Administration

Own from Salesforce provides identity and access management, security, and other settings for Anonymize, Archive, Backup and Recover, Discover, and Seed. Manage global settings such as single sign on (SSO), multi-factor authentication (MFA), and role based access controls (RBAC). You can also access settings that help you respond to data privacy requests, manage your users, and more.

- **[Access to Own from Salesforce Products](https://help.salesforce.com/s/articleView?id=platform.platform_o_access_from_salesforce.htm&release=264.0.0&type=5)**  
    Gain immediate access to Own from Salesforce products.
- **[Accessing Own through the Own API](https://help.salesforce.com/s/articleView?id=platform.platform_o_access_through_api.htm&release=264.0.0&type=5)**  
    Own provides API access through all pricing plans with the purpose of letting you manipulate and export some of your jobs and data.
- **[Sign Up and Sign In to Own from Salesforce Platform](https://help.salesforce.com/s/articleView?id=platform.platform_o_sign_up_and_in.htm&release=264.0.0&type=5)**  
    Sign up for an Own from Salesforce Platform account. Sign in using Single Sign-On (SSO) or a password. Manage account security by resetting or changing your password and unlocking your account if it's blocked.
- **[Managing Multi-Region Accounts in Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.platform_o_multi_region_account.htm&release=264.0.0&type=5)**  
    Provision and link multi-region Own accounts by using the same Master Admin email in each region. Invite users to linked regions with the same email for one credential set, and follow recovery guidance for separate account errors.
- **[Own Regions and IP Addresses for Allowlisting](https://help.salesforce.com/s/articleView?id=platform.platform_o_aws_regions_for_allowlist.htm&release=264.0.0&type=5)**  
    When you limit network traffic to Salesforce, add these IP addresses to the list of Login IP Ranges. This will let Own connect to your environment.
- **[Users Management](https://help.salesforce.com/s/articleView?id=platform.platform_o_users_management.htm&release=264.0.0&type=5)**  
    Use Users Management feature to add and manage users, enable or disable Multi-Factor Authentication (MFA), and manage user roles and permissions. The Master Admin has specific capabilities, such as enabling, disabling, and resetting MFA for users.
- **[Salesforce Integration User License (API Only)](https://help.salesforce.com/s/articleView?id=platform.platform_o_integration_user_api.htm&release=264.0.0&type=5)**  
    The Authenticated User connects the application to the client's Salesforce org. Own doesn't currently support this type of license because the standard API configurations for the Salesforce API Integration User license have insufficient privileges to support usage as the Authenticated User for Own applications: Backup & Recover, Archive, and Seeding.
- **[Set Up Multi-Factor Authentication (MFA)](https://help.salesforce.com/s/articleView?id=platform.platform_o_mfa.htm&release=264.0.0&type=5)**  
    MFA works by adding an additional layer of security to your online account. It requires an additional sign-in credential or authentication step, beyond just your username and password to gain access. MFA allows you to protect access to your account using an app, including Okta Verify, or a FIDO2 Authenticator (for example, Google Authenticator, Salesforce Authenticator, Microsoft Authenticator).
- **[Platform Settings](https://help.salesforce.com/s/articleView?id=platform.platform_o_settings.htm&release=264.0.0&type=5)**  
    The platform settings for the Own Data Platform and related services can be managed through various features and tabs.
- **[Audit Log](https://help.salesforce.com/s/articleView?id=platform.platform_o_audit_log.htm&release=264.0.0&type=5)**  
    The audit log provides admins with a detailed record of recent events for all users.
- **[Using Bring Your Own Storage](https://help.salesforce.com/s/articleView?id=platform.platform_o_byos.htm&release=264.0.0&type=5)**  
    Bring Your Own Storage (BYOS) is ideal for customers who want to own their backup data, in line with company security regulations and AWS storage commitments.
- **[Single Sign On (SSO)](https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_config.htm&release=264.0.0&type=5)**  
    The Own Data Platform supports Single Sign-On using SAML 2.0. You can set your own authentication using your managed Identity Provider instead of using local authentication for password and security policies.
- **[Upload an Asymmetric Key for Azure Blob Storage](https://help.salesforce.com/s/articleView?id=platform.platform_o_key_azure_blob.htm&release=264.0.0&type=5)**  
    Own is migrating to Azure Blob storage, a highly scalable and reliable object storage service. This requires customers with Bring Your Own Key (BYOK) to generate an asymmetric encryption key, as the existing Azure Disk storage uses symmetric keys.
- **[Uploading an Asymmetric Key for Azure Blob Storage FAQ](https://help.salesforce.com/s/articleView?id=platform.platform_o_key_azure_blob_faqs.htm&release=264.0.0&type=5)**  
    Find answers to questions regrading the process, encryption, and other important considerations when migrating data to Azure Blob storage.
- **[GDPR and SaaS FAQs](https://help.salesforce.com/s/articleView?id=platform.platform_o_gdpr_and_saas_faqs.htm&release=264.0.0&type=5)**  
    Find answers to questions concerning OWN from Salesforce related to GDPR and SaaS.
- **[Using the System for Cross-Domain Identity (SCIM) with Own Data Platform](https://help.salesforce.com/s/articleView?id=platform.platform_o_scim_use.htm&release=264.0.0&type=5)**  
    SCIM (System for Cross-domain Identity Management) is an open standard designed to automate and simplify user identity management across systems. A standardized schema ensures smooth operations between different Identity Providers (IdPs) and Own app.
- **[Getting Started with FedRAMP](https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_getting_started.htm&release=264.0.0&type=5)**  
    Before getting started, it is important to understand what is available in FedRAMP due to regulation limitations. FedRAMP limitations apply to all available Own applications.
- **[Manage Business Units](https://help.salesforce.com/s/articleView?id=platform.platform_o_business_units.htm&release=264.0.0&type=5)**  
    Business Units provide a way to manage specific access permissions to environments. This means that users can belong to multiple business units, optionally with different roles in each. Think of business units as different departments to group the users by. For example, a user can be a Read-Only user in one Business Unit but have a Developer role in another business unit.