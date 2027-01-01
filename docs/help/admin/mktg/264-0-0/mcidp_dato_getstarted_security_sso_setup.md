---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59170816d0c295360d77e0caa0b2e71a77879abd6bff15435fe00ff869d37292
title: Set Up SSO in Your Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dato_getstarted_security_sso_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_security_sso_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01b0cf0c084b9d8c5a7c448e0b6da267f521a48092bf43103eb439d847ca6b37
description: After you configure your identity provider, set up SSO in Marketing Cloud Intelligence Data Pipelines with the information you configured.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up SSO in Your Account

After you configure your identity provider, set up SSO in Marketing Cloud Intelligence Data Pipelines with the information you configured.

For more information about configuring identify providers, see [Identity Provider Configuration Settings with MDP SSO](https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_security_sso_settings.htm&release=264.0.0&type=5 "Marketing Cloud Intelligence Data Pipelines supports many providers. Each provider has its own requirements for setting up SSO.")

1. To the right of the navigation bar, click the dropdown arrow, and then click the **Account Settings** icon.
2. Select **Single Sign-On**.
3. To enable SSO, under **Single Sign-On Type**, select **SAML 2.0**.
4. Enter the remote login URL that you received from your identity provider.
5. Enter the X.509 certificate that you received from your identity provider. If your X.509 certificate is stored in a .pem file, open the file with a text editor and paste its contents in the text box.
6. (Optional) You can change the SAML’s NameID format (The default is urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified.)
7. If the authentication context is required, select **Require authentication context**.
8. Save your settings.