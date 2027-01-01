---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15edcd7e8c2d78d07c5f6ffd987377af36de725821164ee23b7447f4e2afdc8b
title: Using Frontdoor.jsp to Bridge an Existing Session Into Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_frontdoorjsp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_frontdoorjsp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c20f6290440aac31c2c23515d9bc70e4bfc10e70fe3193dcb60bae3b455aa763
description: You can use frontdoor.jsp to give users access to Salesforce from a custom web interface, such as a Salesforce site, using their existing session ID and the server URL.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Using Frontdoor.jsp to Bridge an Existing Session Into Salesforce

You can use frontdoor.jsp to give users access to Salesforce from a custom web interface, such as a Salesforce site, using their existing session ID and the server URL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

To authenticate users with frontdoor.jsp, you must parse the session ID (not just the 15-character or 18-character ID) and the instance or domain from the serverUrl of the [LoginResult](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_login_loginresult.htm) returned from a SOAP API `login()` call. We recommend passing these values to frontdoor.jsp through a form that uses a `POST` request.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Always pass sensitive information in the body of a POST request or in a request header. Don't use GET parameters in the URL query string to pass sensitive information. Sensitive information includes but isn't limited to usernames, passwords, OAuth tokens, client secrets, and any personally identifiable information. For more information on security best practices, see [Storing Sensitive Data](https://developer.salesforce.com/docs/atlas.en-us.secure_coding_guide.meta/secure_coding_guide/secure_coding_storing_sensitive_data.htm) in the Secure Coding Guide.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Users with the API Only User permission can use bridged sessions only to change and reset their passwords. They can’t access any other UIs.

For example, this form posts the current session ID to frontdoor.jsp.

```
<form method="POST" action="https://domain_name/secur/frontdoor.jsp">
<input type="hidden" name="sid"
      value="full_sessionID_value" />
<input type="hidden" name="retURL" 
      value="optional_relative_url_to_open" /> 
<input type="submit" name="login" value="Log In" /></form>
```

In this example, domain\_name is the domain of the server URL (for example, myDomainName.my.salesforce.com).

## OAuth 2.0 Hybrid App Token Flows

For OAuth 2.0 hybrid app token flows, the hybrid app sets the domains’ associated SIDs in the session cookies to directly bridge a web session without using frontdoor.jsp.

There’s one scenario that requires you to use frontdoor.jsp with hybrid app token flows: when the web session resets user division on objects via the Reset to Default Division on Login setting. To bypass session interruptions during this flow, include a `directBridge2` parameter with the value set to `true` in the request to frontdoor.jsp. The `directBridge2` parameter directly passes the access token to the session ID cookie of the requested domain. With this flow, the hybrid app uses the same access token for API calls and UI requests, so remembering when your access and refresh tokens expire is unnecessary.

If you require multi-factor authentication (MFA) for your entire org, users are prompted for MFA to access their web session during OAuth hybrid app flows. For implementations that authenticate users with single sign-on (SSO), if users complete MFA using the identity provider’s service, the Salesforce MFA challenge is redundant. You can bypass the Salesforce MFA challenge by setting the `directBridge2` parameter to `true` while bridging the OAuth session via frontdoor.jsp. To bypass MFA with the `directBridge2` parameter, the Use Salesforce MFA for this SSO Provider setting must be disabled for your authentication provider or SAML single sign-on settings, depending on what type of SSO flow you're using. For more information, see [SAML SSO with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&type=5&language=en_US) and [Authentication Provider SSO with Salesforce as the Relying Party](https://help.salesforce.com/s/articleView?id=experience.sso_authentication_providers.htm&type=5&language=en_US).

To use the `directBridge2` parameter, make sure that the session ID value is an OAuth 2.0 access token with the `web` scope and that it’s passed in the POST body, not a query string. The mobile app must use the OAuth 2.0 hybrid app token flows and be able to manage session cookies in web view. The `directBridge2` parameter isn't supported in standard web browsers.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important If you’re not using the Reset to Default Division on Login setting, we don’t recommend using frontdoor.jsp with hybrid app token flows. Instead, bridge into the web session by setting domain SIDs in the session cookies.

Here’s an example form that posts the SID to frontdoor.jsp and includes the `directBridge2` parameter.

```
<form method="POST" action="https://domain_name/secur/frontdoor.jsp">
<input type="hidden" name="directBridge2" 
      value="true" />
<input type="hidden" name="sid" 
      value="full_sessionID_value" />
<input type="submit" name="Submit" />
</form>
```

To learn more about hybrid app token flows, see [OAuth 2.0 Authorization and Session Management for Hybrid Apps](https://help.salesforce.com/articleView?id=remoteaccess_oauth_hybrid_app_flow_about.htm&language=en_US).

## Full Session ID

An example of a full session ID is the access\_token obtained from OAuth authentication. One of the scopes specified when you create an external client app must be web or full.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Not all session types are supported with frontdoor.jsp, such as Experience Cloud site API sessions. For these sessions, consider using SAML for single sign-on, instead.

You have several ways to get a Session ID, such as from UserInfo.getSessionId() in Apex, $Api.SessionID and other sources. Sometimes the ID values from these sources vary depending on context, don't work with frontdoor.jsp, and can pose security risks as you use them. Use the access\_token from an OAuth authentication for a secure, reliable value.

## Relative URL to Open

You can optionally include a URL-encoded relative path to redirect users to the Salesforce user interface or a particular record, object, report, or Visualforce page, for example, /apex/MyVisualforcePage.