---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caa754848612d5a80f954c7f3a08a20246f63e515172f7f3996ec69bf489d057
title: Authorization Through External Client Apps or Connected Apps and OAuth 2.0
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/intro/intro-oauth-and-connected-apps.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/intro-oauth-and-connected-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f58cb8aa92e1482d884fefc672432ea58c3d4789f1de9a9238e6f0f04436123d
products:
  - Salesforce Platform
---

# Authorization Through External Client Apps or Connected Apps and OAuth 2.0

For a client application to access REST API resources, it must be authorized as a safe visitor. To implement this authorization, use either an external client app or a connected app and an OAuth 2.0 authorization flow.

**important:** Creating connected apps is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1) for more details.

## Configure an External Client App or a Connected App

Both external client apps and connected apps request access to REST API resources on behalf of the client application. For an external client app or connected app to request access, it must be integrated with your org’s REST API using the OAuth 2.0 protocol. OAuth 2.0 is an open protocol that authorizes secure data sharing between applications through the exchange of tokens.

For instructions to configure an external client app, see [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm) or [Enable OAuth Settings for API Integration](https://help.salesforce.com/articleView?id=connected_app_create_api_integration.htm) in _Salesforce Help_. For more information about connected apps, see [Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_overview.htm) in _Salesforce Help_.

## Apply an OAuth Authorization Flow

OAuth authorization flows grant a client app restricted access to REST API resources on a resource server. Each OAuth flow offers a different process for approving access to a client application, but in general the flows consist of three main steps.

1.  To initiate an authorization flow, a connected app on behalf of a client app requests access to a REST API resource.
2.  In response, an authorizing server grants access tokens to the external client app or connected app.
3.  A resource server validates these access tokens and approves access to the protected REST API resource.

After reviewing and selecting an OAuth authorization flow, apply it to your external client app or connected app. For details about each supported flow, see [OAuth Authorization Flows](https://help.salesforce.com/articleView?id=remoteaccess_oauth_flows.htm) in _Salesforce Help_.

## Protect Access Tokens with DPoP

Demonstrating Proof-of-Possession (DPoP) binds an OAuth access token to the client that requested it. To use the token, the client must prove that it owns the matching private key. Even if a threat actor steals the token, they can’t use it to access your data.

DPoP is optional. To use it, enable **Require DPoP (Demonstrating Proof-of-Possession)** in the OAuth settings of your external client app or connected app. For setup steps and proof generation, see [OAuth 2.0 DPoP Guide](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_dpop_guide.htm&type=5) in _Salesforce Help_.

When DPoP is required, each REST API request must include these headers:

- `Authorization`: The DPoP-bound access token with the `DPoP` prefix instead of `Bearer`.
- `DPoP`: A signed DPoP proof JWT for this request.

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/Account \
  -H "Authorization: DPoP 00DSG00000slUEr!AQEA..." \
  -H "DPoP: eyJ0eXAiOiJkcG9wK2p3dCIs..."
```

If a request sends a DPoP proof with an access token that isn’t DPoP-bound, Salesforce rejects the request with an `INVALID_AUTH_HEADER` error. To fix this error, get a DPoP-bound access token from an external client app or connected app that requires DPoP, or remove the `DPoP` header.

The same headers apply to Bulk API 2.0 and Apex REST web services.

## More Resources

Salesforce offers the following resources to help you navigate connected apps and OAuth:

- _Salesforce Help_: [External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm)
- _Salesforce Help_: [Authorize Apps with OAuth](https://help.salesforce.com/articleView?id=remoteaccess_authenticate.htm)
- _Salesforce Help_: [OpenID Connect Token Introspection](https://help.salesforce.com/articleView?id=remoteaccess_oidc_token_introspection_endpoint.htm)
- _Salesforce Help_: [OAuth 2.0 DPoP Guide](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_dpop_guide.htm&type=5)
- _Trailhead_: [Build Integrations Using External Client Apps](https://trailhead.salesforce.com/content/learn/projects/build-integrations-with-external-client-apps)
