---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04da754d5fdeff5129f41de0452a18325677e87adb94950b684e54a9ca72016a
title: Single Sign-On (SSO) in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_security_sso.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_security_sso.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 337aae85448cb24dfb14a904556b7677286035bd0aabe9ec51977324ce9acc2a
description: If you’re the administrator of a Marketing Cloud Intelligence account, you can grant team members access by signing into a central identity provider. SSO) makes access easier and more secure for everyone. You can put the identity provider that you already trust in charge of authentication, while team members can access Marketing Cloud Intelligence without another password to manage.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Single Sign-On (SSO) in Marketing Cloud Intelligence

If you’re the administrator of a Marketing Cloud Intelligence account, you can grant team members access by signing into a central identity provider. SSO) makes access easier and more secure for everyone. You can put the identity provider that you already trust in charge of authentication, while team members can access Marketing Cloud Intelligence without another password to manage.

When you set up SSO as the default setting, your identity provider authenticates end users. When a user wants to access Marketing Cloud Intelligence, all processes, policies, and security features that were set up with your identity provider are applied. Security features that Marketing Cloud Intelligence provides, such as two-step verification or the ability to reset passwords, are no longer in effect because your identity provider handles all aspects of authentication.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note RelayState redirection within SSO settings isn’t supported. The interaction between Marketing Cloud Intelligence and SSO providers is only via authentication. After users are authenticated, they’re directed to the relevant workspace and to the default login page in the Marketing Cloud Intelligence platform.

After SSO is turned on, users can log in to the Marketing Cloud Intelligence platform in two ways.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Idp initiated login</td><td class="slds-cell-wrap">Using your identity provider portal (SSO vendor) by clicking the Marketing Cloud Intelligence app.</td></tr><tr class=""><td class="slds-cell-wrap">SP initiated login</td><td class="slds-cell-wrap">Using the <strong class="uicontrol">Users Direct Login</strong> page, which enables you to go directly to your Marketing Cloud Intelligence account online if you’re logged in to your identity provider. You could be redirected to the Idp login page. You can find this URL on the <strong class="uicontrol">Single Sign-On Account Setting</strong> page under <strong class="uicontrol">User Direct Login URL</strong>.</td></tr></tbody></table>

- **[Set Up SSO in Your Account in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_security_sso_setup.htm&release=264.0.0&type=5)**  
    After you configure your identity provider, set up SSO in Marketing Cloud Intelligence with the information you configured.
- **[Identity Provider Configuration Settings with Marketing Cloud Intelligence SSO](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_security_sso_settings.htm&release=264.0.0&type=5)**  
    Marketing Cloud Intelligence supports many providers. Each provider has its own requirements for setting up SSO.