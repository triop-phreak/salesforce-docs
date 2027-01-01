---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37f1f967823ab87d6fa921cf3cba4ffccd76b74b8c225210224bc5e2aa1119b2
title: Single Sign-On (SSO) in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dato_getstarted_security_sso.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_security_sso.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0882314bbce38b8971e8b4ea2e3a79262af1875047d1acb48dd608c6bb2af94a
description: SSO makes access easier and more secure for everyone. You can connect to Marketing Cloud Intelligence Data Pipelines without another password to manage.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Single Sign-On (SSO) in MDP

SSO makes access easier and more secure for everyone. You can connect to Marketing Cloud Intelligence Data Pipelines without another password to manage.

When you set up SSO as the default setting, your identity provider authenticates end users. When a user wants to access MDP, all processes, policies, and security features that were set up with your identity provider are applied. Security features that MDP provides, such as two-step verification or the ability to reset passwords, are no longer in effect because your identity provider handles all aspects of authentication.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note RelayState redirection within SSO settings isn’t supported. The interaction between MDP and SSO providers is only via authentication. After users are authenticated, they’re directed to the relevant workspace and to the default login page in the MDP platform.

After SSO is turned on, users can log in to the MDP platform in two ways.

- **Idp initiated login**—Using your identity provider portal (SSO vendor) by clicking the Datorama app.
- **SP initiated login**—Using the **Users Direct Login** page, which enables you to go directly to your MDP account online if you’re logged in to your identity provider. You could be redirected to the Idp login page. You can find this URL on the **Single Sign-On Account Setting** page under **User Direct Login URL**.

- **[Set Up SSO in Your Account](https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_security_sso_setup.htm&release=264.0.0&type=5)**  
    After you configure your identity provider, set up SSO in Marketing Cloud Intelligence Data Pipelines with the information you configured.
- **[Identity Provider Configuration Settings with MDP SSO](https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_security_sso_settings.htm&release=264.0.0&type=5)**  
    Marketing Cloud Intelligence Data Pipelines supports many providers. Each provider has its own requirements for setting up SSO.