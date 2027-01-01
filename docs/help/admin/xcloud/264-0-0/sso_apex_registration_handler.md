---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f0ff75a45ddbc188f651592e5b8c6916a3163cf3596c01750735f7760dacca
title: Develop an Apex Registration Handler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_apex_registration_handler.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_apex_registration_handler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81a96a9ebb4ec553ca04b74287bef8ce381548190f8e6197074f9f486b332612
description: To set up single sign-on (SSO) with an authentication provider, you must build a registration handler. During SSO, the handler creates and updates users based on information from the identity provider. For high-scale, high-performance use cases, develop a registration handler with Apex.
products:
  - Security
release: "264"
---
# Develop an Apex Registration Handler

To set up single sign-on (SSO) with an authentication provider, you must build a registration handler. During SSO, the handler creates and updates users based on information from the identity provider. For high-scale, high-performance use cases, develop a registration handler with Apex.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To develop a registration handler, create a class that implements the `Auth.RegistrationHandler` interface.

- For detailed information and an example implementation, see [`Auth.RegistrationHandler`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_auth_plugin.htm) in the Apex Reference Guide.
- For more examples, see [https://github.com/salesforceidentity/social-signon-reghandler](https://github.com/salesforceidentity/social-signon-reghandler).

To use the registration handler, when you [Define an Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_predefined_authentication_provider_parent.htm&release=264.0.0&type=5 "To use an authentication provider for single sign-on (SSO), define an authentication provider in Setup by using configuration information from a third-party identity provider. Control security settings, customize the SSO experience with error and logout URLs, and configure registration handler settings. Most authentication providers support single sign-on (SSO) and third-party data access, with the exceptions of GitHub, Microsoft Access Control Service, and X (formerly Twitter)."), specify Apex as the registration handler type and then select your Apex class for the registration handler.

If you don't want to use Apex, you can configure a registration handler with Flow Builder. See these resources for more information.

- [Design an Authentication Provider User Registration Flow](https://help.salesforce.com/s/articleView?id=xcloud.sso_flow_registration_handler_design.htm&release=264.0.0&type=5 "Before you set up an authentication provider registration handler with Flow Builder, understand registration handler requirements.")
- [Example: Authentication Provider Registration Handler Flow](https://help.salesforce.com/s/articleView?id=xcloud.sso_flow_registration_handler_example.htm&release=264.0.0&type=5 "To create a registration handler flow for single sign-on (SSO), customize the Authentication Provider User Registration Flow template. The template creates and updates both internal and external users. It shows you how to use the Get User Data from JSON String and Generate User Data invocable actions. It also shows you how to manage permission set assignments.")