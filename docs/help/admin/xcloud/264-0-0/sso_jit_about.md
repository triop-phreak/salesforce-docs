---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 528ea0c5f053b8bb7001a92b78e1963358356eb800cb0b7c522a287c0ed48138
title: Just-in-Time Provisioning for SAML
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_jit_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd0f743c8b85d4cc6fbd7e5f10710fca08cac2153186b144295bb0db70e775c4
description: Use Just-in-Time (JIT) provisioning to automatically create a user account in your Salesforce org the first time a user logs in with a SAML identity provider. JIT provisioning can reduce your workload and save time because you don’t provision users or create user accounts in advance.
products:
  - Security
release: "264"
---
# Just-in-Time Provisioning for SAML

Use Just-in-Time (JIT) provisioning to automatically create a user account in your Salesforce org the first time a user logs in with a SAML identity provider. JIT provisioning can reduce your workload and save time because you don’t provision users or create user accounts in advance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

With JIT provisioning, an identity provider passes user information to Salesforce in a SAML 2.0 assertion, which is processed by an Apex JIT handler class. The JIT handler does the heavy lifting of creating and updating user accounts. To let Salesforce manage the JIT handler for you, configure standard JIT provisioning. If you want more control, configure JIT provisioning with a custom handler. For more information on custom Apex handlers, see [SamlJitHandler Interface](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_Auth_SamlJitHandler.htm) in the Apex Reference Guide.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note When users are created via JIT-provisioning, their email addresses aren’t automatically verified. Starting in Spring ’24, single sign-on (SSO) users can’t send emails from Salesforce unless they have a verified email address. If your JIT-provisioned users need email-send functionality, verify their email addresses manually. To learn how, see [User Email Address Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_address_verification.htm&type=5&language=en_US).

- **[Enable Just-in-Time Provisioning](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_enable_jit.htm&release=264.0.0&type=5)**  
    Enable Just-in-Time (JIT) provisioning in Salesforce to automatically create or update user accounts when users first log in to Salesforce with SAML single sign-on (SSO).
- **[Edit the SAML Just-in-Time Handler](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_edit_jit_handler.htm&release=264.0.0&type=5)**  
    Finish the custom SAML Just-in-Time (JIT) configuration process by editing the Apex provisioning handler class. You can customize the way Salesforce provisions users when they log in to Salesforce with SAML single sign-on (SSO) for the first time.
- **[Just-in-Time SAML Assertion Fields for Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_requirements.htm&release=264.0.0&type=5)**  
    With Just-in-Time (JIT) provisioning, the identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.
- **[Just-in-Time SAML Assertion Fields for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_community_requirements.htm&release=264.0.0&type=5)**  
    With Just-in-Time (JIT) provisioning for Experience Cloud, you can use a SAML assertion to create Experience Cloud site users the first time they log in from an identity provider. The identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.
- **[Just-in-Time SAML Assertion Fields for Portals](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_portal_requirements.htm&release=264.0.0&type=5)**  
    With Just-in-Time (JIT) provisioning for portals, you can use a SAML assertion to create customer and partner portal users the first time they log in from an identity provider. Customer portals and partner portals aren’t available for new Salesforce orgs as of Summer ’13. Use JIT provisioning with Experience Cloud instead.
- **[Just-in-Time Provisioning Errors](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_errors.htm&release=264.0.0&type=5)**  
    Error codes, descriptions, and details for SAML Just-in-Time (JIT) provisioning are returned in the URL parameters.

#### See Also

- [Just-in-Time SAML Assertion Fields for Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_requirements.htm&release=264.0.0&type=5 "With Just-in-Time (JIT) provisioning, the identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.")
- [Just-in-Time SAML Assertion Fields for Portals](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_portal_requirements.htm&release=264.0.0&type=5 "With Just-in-Time (JIT) provisioning for portals, you can use a SAML assertion to create customer and partner portal users the first time they log in from an identity provider. Customer portals and partner portals aren’t available for new Salesforce orgs as of Summer ’13. Use JIT provisioning with Experience Cloud instead.")
- [Just-in-Time SAML Assertion Fields for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_community_requirements.htm&release=264.0.0&type=5 "With Just-in-Time (JIT) provisioning for Experience Cloud, you can use a SAML assertion to create Experience Cloud site users the first time they log in from an identity provider. The identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.")
- [Just-in-Time Provisioning Errors](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_errors.htm&release=264.0.0&type=5 "Error codes, descriptions, and details for SAML Just-in-Time (JIT) provisioning are returned in the URL parameters.")
- [Example SAML Assertions](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_assertion_examples.htm&release=264.0.0&type=5 "Salesforce supports several SAML assertion formats sent by your identity provider, with extra requirements for specific features like encrypted assertions and Just-in-Time (JIT) provisioning. To help your identity provider determine the format of SAML assertions to use with your Salesforce org, share these examples.")
- [Single Sign-On](https://help.salesforce.com/s/articleView?id=xcloud.sso_about.htm&release=264.0.0&type=5 "Single sign-on (SSO) is an authentication method that enables users to access multiple applications with one login and one set of credentials. For example, after users log in to your org, they can automatically access all apps from the App Launcher. You can set up your Salesforce org to trust a third-party identity provider to authenticate users. Or you can configure a third-party app to rely on your org for authentication.")