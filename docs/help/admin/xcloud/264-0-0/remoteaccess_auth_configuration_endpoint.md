---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2396b5cb2178a24304ad21a03b314578b6ebef60a90373654b954513068421ef
title: Query SAML Authentication Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/remoteaccess_auth_configuration_endpoint.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_auth_configuration_endpoint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee9e2c91e744f4dc30101aa0fa1fdd9c365b757c8dc6b105e8f9e04ed73bebb7
description: You can query the authentication configuration endpoint for information about an org's or Experience Cloud site's SAML single sign-on (SSO) and authentication provider settings. Use this functionality when you’re developing apps that need this information on demand.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Query SAML Authentication Settings

You can query the authentication configuration endpoint for information about an org's or Experience Cloud site's SAML single sign-on (SSO) and authentication provider settings. Use this functionality when you’re developing apps that need this information on demand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

Only Experience Cloud sites or Salesforce orgs can access the authentication configuration endpoint. You don't need a session to access the authentication configuration endpoint.

In response to a request to the authentication configuration endpoint, Salesforce returns basic information in JSON format. This information includes authentication and registration settings, branding assets, and other values related to SSO support for users of Experience Cloud sites or Salesforce orgs.

The format of the authentication configuration endpoint is: https://<site or custom URL>/.well-known/auth-configuration. For example, https://MyDomainName.my.site.com/.well-known/auth-configuration.

## Authentication Configuration Endpoint Response

The authentication configuration endpoint returns the information in JSON format only.

Here’s a sample response.

```
{
  "OrgId": "00DD00#########",
  "Url": "https://MyDomainName.my.site.com/partners",
  "MobileSDK": {
    "UseNativeBrowserForAuthentication": false
  },
  "LoginPage": {
    "LoginPageUrl": "https://MyDomainName.my.site.com/partners/SiteLogin",
    "LogoUrl": "https://MyDomainName.my.site.com/partners/img/logo190.png",
    "BackgroundColor": "#B1BAC1",
    "SelfRegistrationEnabled": true,
    "FooterText": "acme.com",
    "UsernamePasswordEnabled": false
  },
  "SamlProviders": [{
			"name": "ADFS",
			"SsoUrl": "https://adfs.my.salesforce.com?so=00DB00#########"
		}, 
		{
			"name": "SF Identity",
			"SsoUrl": "https://sfid.my.salesforce.com?so=00DB00#########"
		}],
  "AuthProviders": [{
			"name": "LinkedIn",
			"IconUrl": "https://www.linkedin.com/logos/img/logo.png",
			"SsoUrl": "https://login.salesforce.com/services/auth/sso/00DB00000#########/LinkedIn"
		}, 
		{
			"name": "Facebook",
			"IconUrl": "https://www.facebook.com/logos/img/logo.png",
			"SsoUrl": "https://login.salesforce.com/services/auth/sso/00DB00000#########/Facebook"
		}],
  "CertificateLogin": {
		"Name": "Certificate-Based Login",
		"LoginUrl": "https://MyDomainName.my.salesforce.com:8443/services/certauth"
		}
}
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note The `UseNativeBrowserForAuthentication` value is always `false` for an Experience Cloud site.

These values are available only for Experience Cloud sites and are `false` or null for Salesforce orgs.

- `SelfRegistrationEnabled`
- `SelfRegistrationUrl`
- `DefaultProfileForRegistration`
- `FooterText`
- `UsernamePasswordEnabled`

#### See Also

- [My Domain URL Formats](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_app_url_changes.htm&type=5&language=en_US)