---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdbd269aaf87ca84e2fb48a3c23a62717f31fd69aa659b029b163cf31d80c561
title: Salesforce Customer Identity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/identity_about_customers_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.identity_about_customers_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7eb413d9bbc51f4f4ee50123d368d27eb00b89aaf635f6ca8a1ff6abdc50b451
description: Salesforce Customer Identity is an Identity and Access Management (IAM) service that improves your engagement with your customers and partners. Create sites for your customers and partners that are customized to your needs and best represent your brand. Use various tools to customize how your users log in, register, verify their identity, and use single sign-on to access your web pages and apps.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Salesforce Customer Identity

Salesforce Customer Identity is an Identity and Access Management (IAM) service that improves your engagement with your customers and partners. Create sites for your customers and partners that are customized to your needs and best represent your brand. Use various tools to customize how your users log in, register, verify their identity, and use single sign-on to access your web pages and apps.

Customer Identity is similar to Salesforce Identity for Employees, but focuses on how customers and partners connect to your org and experience your brand.

Before you get started, make sure you have the External Identity license or the Community license. For more information, see [Salesforce Identity Licenses](https://help.salesforce.com/articleView?id=identity_licenses.htm&language=en_US).

Here are some additional resources outside of Salesforce Help, where you can learn more about identity features for customers, partners, and Experience Cloud sites.

- [Identity Basics Trailhead](https://trailhead.salesforce.com/module/identity_basics) - Get an overview of Salesforce Identity features and users. Learn key terms like single sign-on and identity protocols like OAuth 2.0 and OpenID Connect.
- [Identity for Customers Trailhead](https://trailhead.salesforce.com/module/identity_external) - Walk through setting up Customer Identity on a trial developer org.
- For more information on customizing Customer Identity for your business, check out our advanced samples on the [Salesforce Identity GitHub account](https://github.com/salesforceidentity).
- If you don’t see an answer to your question or a solution to your problem on Salesforce Help, post to the Salesforce Identity group in the Trailblazer Community. The Salesforce Identity Team loves to hear from customers.

Follow these topics in this order to guide you through the process of implementing Customer Identity features in your Salesforce production org. Keep in mind that you can activate your Experience Cloud site at any point after it’s enabled and your login page is set up.

- **[Prepare Your Org for Salesforce Customer Identity](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_prepare_your_org.htm&release=264.0.0&type=5)**  
    Before you get started with Salesforce Customer Identity, complete administrative tasks to integrate Salesforce Customer Identity features with customer and partner business processes.
- **[Passwordless Login](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_passwordless_login_use_cases.htm&release=264.0.0&type=5)**  
    To make login and registration more accessible to your users, configure passwordless login. With passwordless login, users can log in, sign up, and even register identity verification methods without the trouble of remembering usernames or passwords.
- **[Self-Registration](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_self_registration_use_cases.htm&release=264.0.0&type=5)**  
    Use self-registration to invite new visitors to join your Experience Cloud site. When new users access your site’s login page, they see a self-registration option that leads them to a page where they can sign up. Depending on your use case, you can configure self-registration for business accounts, which allows users to register themselves as contacts under an account associated with a company. Or you can configure self-registration for person accounts to support a business-to-consumer (B2C) model where users register as individuals.
- **[Single Sign-On for Salesforce Customer Identity](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_single_sign_on_use_cases.htm&release=264.0.0&type=5)**  
    With single sign-on (SSO) for Salesforce Customer Identity, users can log in to multiple applications with one set of credentials. Depending on your use case, you can configure your site as a service provider or relying party so users can log in with credentials from a third party, such as Google. Or you can set up your site as an identity provider so it can authenticate users for a third-party app. You can also set up SSO between your site and mobile apps.
- **[Headless Identity for Customers and Partners](https://help.salesforce.com/s/articleView?id=xcloud.headless_identity_customers_overview.htm&release=264.0.0&type=5)**  
    Headless identity helps you separate back-end authentication processes from front-end identity experiences. With Salesforce headless identity, use the power of Salesforce Customer Identity for authentication while maintaining control of the user experience in an off-platform app. Salesforce offers headless username-password login, passwordless login, registration, forgot password, and guest user flows. You can also link a single sign-on (SSO) provider to your headless app to create a native SSO experience.
- **[Embedded Login](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_embedded_login_use_cases.htm&release=264.0.0&type=5)**  
    With Salesforce Identity Embedded Login, you can integrate Salesforce login capabilities into your own external website. When customers access your external website, they see a login form that prompts them to enter a username and password. Depending on the use case, you can use Embedded Login as a single sign-on (SSO) alternative for your external webpages. Or use Embedded Login to add a layer of authentication to purchases by requiring customers to log in first.
- **[Customize Login, Logout, and Password Management Pages](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_page_use_cases.htm&release=264.0.0&type=5)**  
    Control the look and behavior of the pages users see when they log in to your site. Depending on the type of login page, you can further customize it with Experience Builder, Apex, and Visualforce. You can also customize the pages users see when they log out and when they manage their passwords, including Reset Password and Forgot Password Pages.
- **[Customized One-Time Password Delivery for Experience Cloud Identity Verification](https://help.salesforce.com/s/articleView?id=xcloud.custom_otp_provider.htm&release=264.0.0&type=5)**  
    For more control over identity verification for external users, use a messaging provider of your choice to send one-time passwords (OTPs) via SMS. With a custom messaging provider, you can take charge of your branding. Personalize the content of messages and the SMS short code that shows who sent the message to the user's phone number.
- **[Brand Your Identity Pages with Dynamic URLs](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_dynamic_create_brands.htm&release=264.0.0&type=5)**  
    With dynamic branding, you can customize the branding of your login experience depending on context, such as who the user is or where they're logging in from. For example, change which logo you display depending on whether the user is an employee or customer. Or display a particular self-registration page based on the user's country code.
- **[Manage Sites with Contactless Users](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_contactless_users_use_cases.htm&release=264.0.0&type=5)**  
    The contactless users feature provides flexibility and efficiency in managing your customer and partner user data. You can maintain a lightweight directory of these types of user records to preserve community licenses. And if these users need access to your site’s features and licenses, you can upgrade them to licensed users.