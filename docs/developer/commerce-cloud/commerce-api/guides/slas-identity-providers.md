---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fd3925f4df1f2217ecfc4a1ee13687fbab556c50e6c4d895403b393cbe4ad07
title: SLAS Identity Providers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/slas-identity-providers.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-identity-providers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b24c36703e8624e95c26304f525ae515b2dee23c9ae70fa80319bb6bc540238
products:
  - B2C Commerce
---
# SLAS Identity Providers

To support logging in with social media accounts or other federated login systems (Google’s, for example), you must set up an external identity provider (IDP) for SLAS.

When using an IDP, shopper credentials are stored in the external identity system, instead of the B2C Commerce. Using IDPs is optional. You can still use SLAS for implementing login and API access for shoppers whose credentials are stored in the B2C Commerce system as well (not the external IDP).

When a shopper logs in through an IDP, a customer record related to that IDP is typically created. For example, if `rachel.rodriquez@example.com` logs in first using Google and second using Facebook, two separate customer records are created. If Rachel logs in with Google, makes a purchase, and then logs in with Facebook, they can’t see the purchase that they made while logged in with Google. To see the purchase again, they must log in with Google (not Facebook).

## SLAS Restrict /login Endpoint Access

When you are only using 3rd party identity providers (IDPs) for SLAS authentication, configure a SLAS client ID to block access to the SLAS `/login` endpoint, which is not needed for 3rd party IDP workflows.

To block the use of the `/login` endpoint, set the `loginEpRestrict` parameter to `true` (enabled) when configuring the SLAS client ID in the SLAS Admin UI. For security reasons, when `loginEpRestrict` is set to `true` (enabled), calls to the `/login` endpoint return a 403 Forbidden code.

To allow access to the SLAS `/login` endpoint, do either of the following actions:

- Configure a separate SLAS client ID that does not have `loginEpRestrict` enabled.
- Disable the `loginEpRestrict` parameter.

By default, loginEpRestrict is set to false(not enabled), which allows SLAS /login endpoint calls to be processed.

## Register an Identity Provider

To set up a supported IDP, first create an OAuth client in the IDP's administration portal. Next, use the [SLAS Admin UI](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html) or [SLAS Admin API](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth-admin?meta=Summary) to configure the IDP for a SLAS tenant.

You can set up more than one IDP for a tenant. For example, you could set up both Google and Facebook as IDPs for the same tenant.

Here’s an example request to set up Google as an IDP using the SLAS Admin API [registerIdentityProvider](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth-admin?meta=registerIdentityProvider) endpoint:

```bash
curl 'https://$CODE.api.commercecloud.salesforce.com/shopper/auth-admin/v1/tenants/$TENANT/idps/$IDP_NAME' \
    --request 'PUT' \
    --header 'Content-Type: application/json' \
    --header "Authorization: Bearer $ACCESS_TOKEN" \
    --data-raw '{
        "name": "$IDP_NAME",
        "clientId": "$IDP_CLIENT_ID",
        "clientSecret": "$IDP_CLIENT_SECRET",
        "authUrl": "https://accounts.google.com/o/oauth2/v2/auth",
        "tokenUrl": "https://www.googleapis.com/oauth2/v3/token",
        "tokenInfoUrl": "https://www.googleapis.com/oauth2/v3/tokeninfo",
        "userInfoUrl": "https://www.googleapis.com/oauth2/v3/userinfo",
        "redirectUrl": "https://$CODE.api.commercecloud.salesforce.com/shopper/auth/v1/idp/callback/$IDP_NAME",
        "preferenceValue": false
    }'
```

- `name`'s value must be prefixed with an identifier for a supported IDP. Append a `-` to the prefix followed by a string to create variations. For example, use `google` `google-test` , but not `googletest"`.
- `redirectUrl` follows a specific format.
- The IDP uses the `redirectUrl` to redirect back to SLAS so that the shopper can stay logged in and a SLAS authorization code is created.
- By default, SLAS uses [`client_secret_basic`](https://datatracker.ietf.org/doc/html/rfc6749#section-2.3.1) authentication to interact with the IDP. To change the method to `client_secret_post` provide `isClientCredsBody: true` in the request body.

## Log In with an Identity Provider

To log a shopper in with an IDP, follow federated login flows detailed in the [public](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-public-client.md#registered-user-federated-login) or [private](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-private-client.md#registered-user-federated-login) use cases guides.

An example of a public client flow is shown below using the [authorizeCustomer](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=authorizeCustomer) and [getAccessToken](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getAccessToken) endpoints:

```bash
CODE='my-shortcode'
ORG='my-org'
CLIENT='my-slas-client-id'
SITE='my-site-id'
REDIRECT='http://example.com/callback'

BASE_SCAPI="https://$CODE.api.commercecloud.salesforce.com"
BASE_AUTH="$BASE_SCAPI/shopper/auth/v1/organizations/$ORG"

# 1. Call SLAS `authorizeCustomer` to get a authorization URL to provide the shopper.
VERIFIER=$(openssl rand -base64 96 | tr -d '\n' | tr '/+' '_-' | tr -d '=')
CHALLENGE=$(echo -n "$VERIFIER" | openssl dgst -binary -sha256 | openssl base64 -A | tr '/+' '_-' | tr -d '=')
AUTH_URI=$(
    curl "$BASE_AUTH/oauth2/authorize" \
        -G \
        -d "client_id=$CLIENT" \
        -d "channel_id=$SITE" \
        -d "redirect_uri=$REDIRECT" \
        -d 'response_type=code' \
        -d 'hint=auth0' \
        -d "code_challenge=$CHALLENGE" \
        -D- |
        grep -i 'location' | awk '{ print $2}' | tr -d '\r\n'
)

# 2. The shopper opens the authorization URL.
echo -e "\n--> Open a browser to authenticate..."
echo "$AUTH_URI"

# 3. If the shopper authenticates, their browser is sent to the redirect URI
#    with code and USID params in the query string.
echo -en "\n--> Enter Code and USID: "
read -r USID_AND_CODE

# 4. The USID and code are provided to `getAccessToken` to get a token response.
echo -e "\n--> POST oauth2/token"
curl "$BASE_AUTH/oauth2/token" \
    -d "code_verifier=$VERIFIER" \
    -d 'grant_type=authorization_code_pkce' \
    -d "redirect_uri=$REDIRECT" \
    -d "$USID_AND_CODE"
```

If the shopper does not successfully authenticate or cancels the authentication, the browser is sent to the redirect URI with the details of the error in the query string.

**note:** Calling the SLAS [`logoutCustomer`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=logoutCustomer) endpoint does not log the customer out of a third-party IDP. The customer must explicitly log out from the IDP.

## Customize Redirect Domain

Some IDPs, notably Google, display the redirect URL (or part of the redirect URL) on the OAuth consent screen.

To customize the redirect URL so that it includes your domain:

1. On a branded domain, configure a reverse proxy to proxy the SLAS IDP callback URL. For example: `https://auth.example.com/slas-callback/{idp_name}` → `https://$SHORT_CODE.api.commercecloud.salesforce.com/shopper/auth/v1/idp/callback/$IDP_NAME`.
2. Configure the IDP’s OAuth client to include the reverse proxy URL as an allowed callback URL.
3. Configure your SLAS IDP settings to use the reverse proxy URL for the `redirectUrl` parameter. You can register a new IDP or update an existing one using either the [registerIdentityProvider](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth-admin?meta=registerIdentityProvider) endpoint of the SLAS Admin API or the IDP page of the SLAS Admin UI.

### For PWA Kit Developers

If you are a PWA Kit developer, skip the step of configuring a reverse proxy. (You still must do the other two configuration steps described earlier.) By default, PWA Kit projects are already configured to use Managed Runtime’s reverse proxy to forward requests with `/mobify/proxy/api/` in the path to the B2C Commerce API. A SLAS IDP callback URL in a PWA Kit project looks like this:

```bash
https://www.example.com/mobify/proxy/api/shopper/auth/v1/idp/callback/$IDP_NAME
```

For more information on proxying with PWA Kit and Managed Runtime, see [Proxy Requests](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/proxying-requests.html).

## Pass Query Parameters to 3rd Party Identity Providers

For auth code flows with 3rd parties, SLAS allows for the addition of query parameters to the SLAS `/authorize` endpoint that can be passed through to the 3rd party IDP `/authorize` endpoint.

SLAS looks for the 3rd party authorization parameters that have a prefix of **“c\_”**. When present, SLAS passes these through to the **3rd party IDP `/authorize`** endpoint.

- SLAS looks for query params that begin with **“c\_”**, for example:
  - **c_auth0_state=a495d731-66a1-4e0b-9b57-b9fa4adca2cc&c_parm2:jakku,**
- SLAS removes the “**c\_**” prefix and add the key value pairs to the 3rd party IDP /authorize URI as query parameters, for example:
  - ...auth0/authorize&**auth0_state=a495d731-66a1-4e0b-9b57-b9fa4adca2cc,&param2=jakku**&scope=offline email...
- SLAS validates the 3rd party IDP /authorize endpoint query parameters:
  - Values missing from the key value pair will drop the query parameter from being added.
  - Total character length of all 3rd party IDP /authorize endpoint query parameters cannot exceed 2K.

### Call Flow

![SLAS Identity Provider call flow with custom parameters](https://developer.salesforce.com/docs/media/commerce-api/slas-idp-custom-parameters.png)

1. A Web, SPA, or Mobile app or a BFF calls the SLAS `/authorize` endpoint.
2. The call includes the OAuth `STATE` param and `NEW` customer parameters denoted with `c_`.
3. SLAS saves the `CALLER_STATE` and returns it later via a redirect.
4. SLAS calls the downstream IDP `/authorize` endpoint as part of an SSO flow. The call includes the `SLAS_STATE` value and the custom parameters provided to SLAS in the first step.
5. The IDP performs the authentication call.
6. The IDP returns the `SLAS_STATE` in a redirect call.
7. SLAS pulls the `CALLER_STATE` from its backing store.
8. SLAS returns the `CALLER_STATE` in the redirect back to the original caller.

Example cUrl command to SLAS with an IDP state variable `c_auth0_state`:

```sh
curl --location
'http://localhost:9020/api/v1/organizations/bgvn_stg/oauth2/authorize?
client_id=879a9730-3b3e-477d-9ea0-1c7bab5f2833
&redirect_uri=https://shotz.photo.com/auth/callback
&hint=auth0
&state=a495d731-66a1-4e0b-9b57-b9fa4adca2cc
&scope=offline_access%20openid%20email
&channel_id=SiteGenesis
&response_type=code
&ui_locales=en
**&c_auth0_state=a495d731-66a1-4e0b-9b57-b9fa4adca2cc**
**&c_param2=jakku**'
```

SLAS then creates the location header for the call to the 3rd-party IDP’s `/authorize` endpoint:

```diff
-->auth0_idp/authorize?
grant_type=autorization_code
&response_type=code
&client_id=879a9730-3b3e-477d-9ea0-1c7bab5f2833
&state=8fb24a51-d4cc-42bd-af02-7c1740a1448c
&redirect_uri=http://localhost:8090/sso/callback]
&scope=offline_access openid email profile
&ui_locales=en
**&****auth0_state****=****a495d731****-****66a1****-****4e0b****-****9b57****-****b9fa4adca2cc**
&param2=jakku
```

The previous call results in a callback to SLAS from the IDP with **8fb24a51-d4cc-42bd-af02-7c1740a1448c** preserved per the OIDC spec.

**note:** Neither custom parameters nor custom parameters values are returned to `redirect_uri` when authentication is complete.

## Supported Identity Providers

The following IDPs are natively supported by SLAS:

- `adfs`: [Active Directory Federated Service](https://learn.microsoft.com/en-us/windows-server/identity/ad-fs/development/ad-fs-openid-connect-oauth-concepts)
- `apple`: [Apple](https://developer.apple.com/sign-in-with-apple/get-started/)
- `auth0`: [Auth0](https://auth0.com/docs/authenticate)
- `azure_adb2c`: Azure Active Directory B2C
- `azure`: [Azure Active Directory](https://learn.microsoft.com/en-us/azure/active-directory/fundamentals/auth-oauth2)
- `cognito`: [Amazon Cognito](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html)
- `facebook`: [Facebook](https://developers.facebook.com/docs/facebook-login/guides/advanced/manual-flow)
- `forgerock`: [Forgerock](https://backstage.forgerock.com/docs/am/7/oauth2-guide/oauth2-register-client.html)
- `gigya`: [SAP Gigya](https://help.sap.com/docs/SAP_BUSINESS_ONE_IAM/548d6202b2b6491b824a488cfc447343/7f94c5836fad44e6a02322d39e229cc3.html)
- `gigya_social`: [SAP Gigya Social Login](https://help.sap.com/docs/SAP_CUSTOMER_DATA_CLOUD/8b8d6fffe113457094a17701f63e3d6a/4172d0a670b21014bbc5a10ce4041860.html)
- `google`: [Google](https://developers.google.com/identity/protocols/oauth2)
- `line`: [Integrating LINE Login with your web app](https://developers.line.biz/en/docs/line-login/integrate-line-login/)
- `okta`: [Okta](https://developer.okta.com/docs/reference/api/oidc/)
- `ping`: [Ping Identity](https://docs.pingidentity.com/)
- `salesforce`: [Salesforce](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-salesforce-idp.md)

**note:** SLAS only supports IDPs that support OpenID Connect. SLAS does not support SAML.

Use SLAS' [default IDP functionality](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-default-idp.md) to configure other IDPs.

### Apple IDP Configuration

Configuring Apple as an IDP requires additional configuration:

- The `authUrl` must be `https://appleid.apple.com/auth/authorize?response_mode=form_post`.
- The client secret must be the Apple application private key. From the Apple Developer Dashboard under Certificates IDs & Profiles select Keys. Select the key to be used with SLAS and download its `.p8` file. Use the value between `-----BEGIN PRIVATE KEY-----` and `----END PRIVATE KEY-----` as the client secret.
- Provide the Key ID obtained from Apple when you created your private key for client authentication. This value is also in the Apple Developer Dashboard under Certificates IDs & Profiles under Keys.
- Provide your Apple Team ID.

Here’s an example request to set up Apple as an IDP using the SLAS Admin API [`registerIdentityProvider`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth-admin?meta=registerIdentityProvider) endpoint:

```bash
curl 'https://$CODE.api.commercecloud.salesforce.com/shopper/auth-admin/v1/tenants/$TENANT/idps/apple' \
    --request 'PUT' \
    --header 'Content-Type: application/json' \
    --header "Authorization: Bearer $ACCESS_TOKEN" \
    --data-raw '{
        "name": "apple",
        "clientId": "com.example.www.client",
        "clientSecret": "MIGTAgEAMBMGByqGSM49AgqGSM49AwEHBHkwdwIBAQQgaWDdP1NOT4sCSMf0wQDyVLkCczhW+G1HkiNPSW6ZkwugCgYIKoZIzj0DAQehRANCAAQKdXHgaSwThJU6Z6KMgwmko1kRFSiZSRulPdGoTxwHkFItObxCMWyf3ZOrSfiRTddC3B5eB6IfL2AxpjGU7nob",
        "keyId": "22T2PARP65",
        "teamId": "6WV5TS3D7M",
        "authUrl": "https://appleid.apple.com/auth/authorize?response_mode=form_post",
        "tokenUrl": "https://appleid.apple.com/auth/token",
        "tokenInfoUrl": "https://appleid.apple.com/auth/token",
        "userInfoUrl": "https://appleid.apple.com/auth/token",
        "redirectUrl": "https://$CODE.api.commercecloud.salesforce.com/shopper/auth/v1/idp/callback/$IDP_NAME",
        "preferenceValue": false
    }
```
 ### LINE IDP Configuration

  When a shopper signs in with LINE for the first time, SLAS attempts to link the sign-in to an existing storefront
  profile before creating a new customer record. If SLAS finds a matching identifier returned by LINE on an existing
  profile, the LINE sign-in is linked to that profile. If no match is found, SLAS creates a new customer record as
  usual.

  This linking check applies only to the first-time LINE sign-in for a shopper. It doesn't change LINE token
  refresh behavior, and it doesn't affect linking behavior for other identity providers (such as Apple or Azure).

  The behavior reduces duplicate customer records when a shopper already exists in your customer base (for example, a
  shopper who previously registered natively and later signs in with LINE).                    

  For details on how SLAS matches and merges shopper profiles across identity providers, see [Merge Shopper 
  Profiles](https://developer.salesforce.com/docs/commerce/commerce-api/guide/merge-shopper-profiles.html).
