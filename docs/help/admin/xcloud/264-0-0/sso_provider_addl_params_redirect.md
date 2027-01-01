---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 069b615ad9a5716e84aae1b72af35223d2bb1a3c2b07f4685fe21fae0bb13d83
title: Redirect Users to Secure URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_addl_params_redirect.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_redirect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4296db3294505cbe92a70d47b8001952a21b5981e88acd659d6b7d421f0a6227
description: When you set up single sign-on (SSO) with an authentication provider, use protected URL redirect parameters to redirect users to *.force.com pages and prevent malicious redirects.
products:
  - Security
release: "264"
---
# Redirect Users to Secure URLs

When you set up single sign-on (SSO) with an authentication provider, use protected URL redirect parameters to redirect users to \*.force.com pages and prevent malicious redirects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Add protected URL redirect parameters to your SSO client configuration URLs. For example, you set up a Google authentication provider and configure SSO for your Salesforce org. You want to redirect users to a page in your org that confirms successful login, so you add the startURL parameter to your SSO client configuration URL. A user logs in to your org and is redirected to Google to provide credentials. Then they’re redirected to the login confirmation page in your org.

The URL redirect parameters are not case-sensitive. For example, both `retURL` and `returl` redirect users after they click the **Back** button.

Protected URL Redirect Parameters  
| **Parameter** | **Usage** |
| --- | --- |
| startURL | Redirect users after authenticating |
| retURL | Redirect users when they click the **Back** button |
| saveURL | Redirect users when they click the **Save** button |
| cancelURL | Redirect users when they click the **Cancel** button |

For the startURL parameter, you must use a relative URL. If you use an absolute URL, you get an error. If you don’t add startURL, Salesforce sends the user to `/home/home.jsp` for a standard application or portal, or to the default sites page for a site.

For the Single Sign-On Initialization URL, startURLsends users to the location you specified after they log in. The **Continue to Salesforce** link on the confirmation page leads to the Existing User Linking URL.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

Here are two examples of protected URL redirect parameters added to the Single Sign-On Initialization URL, where:

- orgID is your Authentication Provider ID.
- URLsuffix is the value you specified when you defined the authentication provider.

Here’s the startURL parameter added to the SSO Initialization URL:

```
https://login.salesforce.com/services/auth/sso/orgID/URLsuffix?startURL=%2F005x00000000001
```

Here’s the cancelURL parameter added to the SSO Initialization URL:

```
https://login.salesforce.com/services/auth/sso/orgID/URLsuffix?cancelURL=%2Fapex%2FCancelApproval
```