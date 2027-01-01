---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b20adc8e2d429f3f9875dbc74cd59259f381eae6dc608c341e12318e4ad01aa
title: SAML for Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_auth_configure_saml.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_auth_configure_saml.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fea1052a3b597efe5b3ee50bc4ed8f11286c2aeba22b040454944758b6a4553
description: If your Salesforce org already uses SAML single sign-on (SSO) to simplify and standardize your user authentication, you can extend this capability to your Experience Cloud sites.
products:
  - Experiences
release: "264"
---
# SAML for Experience Cloud Sites

If your Salesforce org already uses SAML single sign-on (SSO) to simplify and standardize your user authentication, you can extend this capability to your Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

When implementing SAML SSO for Experience Cloud sites, the key is to use the site URL associated with login for the SSO flow. Also, make sure that the site URL in the SAML assertion POST includes `/login`. For more information, see [SAML Single Sign-On with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&type=5&language=en_US).

#### See Also

- [Example SAML Assertions](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_assertion_examples.htm&type=5&language=en_US)
- [FAQs for Single Sign-On](https://help.salesforce.com/s/articleView?id=xcloud.sso_tips.htm&type=5&language=en_US)