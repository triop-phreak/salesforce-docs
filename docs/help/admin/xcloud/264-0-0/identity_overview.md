---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1811bf2e8bac2cefd83dd77cbbb93a82bcf9a74e996e59013b3f05e2888fae6c
title: Identify Your Users and Manage Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/identity_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.identity_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7f4fd817886e466298c38aca12e8c20e8d9c300a0b6b2f77aeebf818971da62
description: Deliver identity and access management services directly from your Salesforce org. With Salesforce identity services, you can authenticate users across your orgs, Experience Cloud sites, and digital channels to provide authorized access to your data.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Identify Your Users and Manage Access

Deliver identity and access management services directly from your Salesforce org. With Salesforce identity services, you can authenticate users across your orgs, Experience Cloud sites, and digital channels to provide authorized access to your data.

Salesforce identity offers features to address authentication (making sure that your users are who they say they are) and authorization (controlling who can access what). A well-designed Salesforce identity implementation begins with determining which features are right for your org and prioritizing them. Following are the solutions offered with Salesforce identity services.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note Looking for help with multi-factor authentication (MFA), single sign-on (SSO), passwordless login with passkeys, or another identity topic that you don't see here? See [Secure Your Salesforce Org](https://help.salesforce.com/s/articleView?id=xcloud.security_secure_your_org.htm&language=en_US) for these topics and more security-related content.

- **[Who Is Salesforce Identity For?](https://help.salesforce.com/s/articleView?id=xcloud.who_is_salesforce_identity_for.htm&release=264.0.0&type=5)**  
    Salesforce identity services are for all users who interact with your Salesforce org, Experience Cloud sites, other apps, and other services. These users are employees, customers, potential customers, and partners of your company, and they all have unique identity needs.
- **[Salesforce Identity Licenses](https://help.salesforce.com/s/articleView?id=xcloud.identity_licenses.htm&release=264.0.0&type=5)**  
    All identity services that are built into the Salesforce Platform are included with every paid license in the Enterprise, Unlimited, Performance, and Developer Editions.
- **[Secure Your Salesforce Org with SSO, MFA, and More Identity Features](https://help.salesforce.com/s/articleView?id=xcloud.identity_secure_your_org_pointer.htm&release=264.0.0&type=5)**  
    Some user authentication and identity verification features are now available in the Secure Your Salesforce Org section of Salesforce Help. The features in the security section include multi-factor authentication (MFA), single sign-on (SSO), passwordless login with passkeys, Lightning Login, certificate-based authentication, and identity verification. These security features help you protect your org and user data.
- **[Identity Connect](https://help.salesforce.com/s/articleView?id=xcloud.identityconnect_about.htm&release=264.0.0&type=5)**  
    Identity Connect integrates Microsoft Active Directory (AD) user accounts with Salesforce user records. When a user account is created or updated in AD, Identity Connect pushes those updates to the Salesforce user record seamlessly and instantaneously. For example, when a user is created in AD, the Salesforce user record is created as part of the provisioning process. When deprovisioned, the user’s Salesforce session is revoked immediately. You can also use Identity Connect for single sign-on to Salesforce.
- **[Custom Login Flows](https://help.salesforce.com/s/articleView?id=xcloud.security_login_flow.htm&release=264.0.0&type=5)**  
    A login flow directs users through a login process before they access your Salesforce org or Experience Cloud site. You can use a login flow to control the business processes that your users follow when they log in to Salesforce. After Salesforce authenticates a user, the login flow directs the user through a process, such as enforcing strong authentication or collecting user information. When users complete the login flow successfully, they’re redirected to their Salesforce org or site. If unsuccessful, the flow can log out users immediately.
- **[Login Access](https://help.salesforce.com/s/articleView?id=xcloud.identity_login_access.htm&release=264.0.0&type=5)**  
    As a Salesforce admin, you can set up your org to allow Salesforce support users, partner support users, or subscribers to log in to a Salesforce org as another user. For example, to help troubleshoot user issues, a support user can log in to a Salesforce org as the user experiencing the problem. You can also configure your org to require users to grant login access to support users or subscribers trying to log in as that user.
- **[External Client Apps and Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_integrations.htm&release=264.0.0&type=5)**  
    There are two options to connect your Salesforce data with third-party applications. Both connected apps and external client apps are frameworks to integrate data. External client apps are the next generation of connected apps. They’re fully metadata-compliant and include structural improvements to maintain separate user roles and allow second-generation managed packaging.
- **[Authorize Apps with OAuth](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_authenticate.htm&release=264.0.0&type=5)**  
    OAuth is an open protocol that authorizes a client application to access data from a protected resource through the exchange of tokens. OAuth tokens are essentially permissions given to a client application.
- **[App Launcher](https://help.salesforce.com/s/articleView?id=xcloud.identity_app_launcher.htm&release=264.0.0&type=5)**  
    The App Launcher is how users switch between apps. It displays tiles that link to a user’s available Salesforce, connected (third-party), and on-premises apps. You can determine which apps are available to which users and the order in which the apps appear. You can also make the App Launcher the default landing page when users first open Salesforce.
- **[Manage API Access](https://help.salesforce.com/s/articleView?id=xcloud.security_api_access_control_about.htm&release=264.0.0&type=5)**  
    Use API Access Control to manage access to your Salesforce APIs. With this feature, you can restrict all users from accessing your Salesforce APIs unless they’re pre-authorized through an approved (allowlisted) connected app. Or you can restrict only customers and partners from accessing your Salesforce APIs unless they’re using a connected app that is installed in your org.
- **[Manage Salesforce User Identities with SCIM](https://help.salesforce.com/s/articleView?id=xcloud.identity_scim_overview.htm&release=264.0.0&type=5)**  
    You can provision and manage your Salesforce user identities across systems with the open standard System for Cross-Domain Identity Management (SCIM). The Salesforce implementation provides extensions to the SCIM 2.0 specification so that you can edit and manage Salesforce user properties using REST API operations.
- **[Salesforce Customer Identity](https://help.salesforce.com/s/articleView?id=xcloud.identity_about_customers_partners.htm&release=264.0.0&type=5)**  
    Salesforce Customer Identity is an Identity and Access Management (IAM) service that improves your engagement with your customers and partners. Create sites for your customers and partners that are customized to your needs and best represent your brand. Use various tools to customize how your users log in, register, verify their identity, and use single sign-on to access your web pages and apps.
- **[Monitor Access to Your Salesforce Orgs and Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=xcloud.identity_monitor_access.htm&release=264.0.0&type=5)**  
    Monitor access to your Salesforce orgs and Experience Cloud sites by reviewing and managing who’s logging in and how they're verified. View SAML and OpenID Connect authentication request errors and success. And track and monitor which devices are accessing your orgs and sites.