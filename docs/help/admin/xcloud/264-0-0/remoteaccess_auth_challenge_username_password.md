---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c95ed31fb25c998946961d23b781ebb8276209c5e893194e16b3be5e109ba11d
title: "OAuth 2.0 for First-Party Applications: Headless Username-Password Flow for Private Clients"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/remoteaccess_auth_challenge_username_password.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_auth_challenge_username_password.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6abb9ef9ed284595c8add3fc4f971f2e4ab416aea50f4d8cea55e86d452ad4d
description: To set up username-password login for an off-platform app developed by your company, use this headless username-password login flow, which implements the OAuth 2.0 for First-Party Applications draft standard protocol. With this flow, you can entirely control the front-end login experience in your first-party app while Salesforce handles the backend work of authenticating users and granting access to protected resources. This flow is supported only for private clients, such as client-server apps, and is supported only for external users
products:
  - Security
  - Cross Cloud
release: "264"
---
# OAuth 2.0 for First-Party Applications: Headless Username-Password Flow for Private Clients

To set up username-password login for an off-platform app developed by your company, use this headless username-password login flow, which implements the OAuth 2.0 for First-Party Applications draft standard protocol. With this flow, you can entirely control the front-end login experience in your first-party app while Salesforce handles the backend work of authenticating users and granting access to protected resources. This flow is supported only for private clients, such as client-server apps, and is supported only for external users

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To set up headless username-password login for a private client, you can also use [this version](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_authorization_code_credentials_flow.htm&type=5&language=en_US) of the Authorization Code and Credentials Flow, which implements Headless Identity APIs. Both flows accomplish the same use case—headless username-password login for an app outside of the Salesforce platform. But there are a few key differences to keep in mind.

 
| OAuth For First-Party APPS | Headless Identity APIS |
| --- | --- |
| Supported only for private clients. | Supported for public and private clients. |
| Conforms to the [OAuth 2.0 for First-Party Applications draft protocol](https://www.ietf.org/archive/id/draft-parecki-oauth-first-party-apps-00.html). | Proprietary Salesforce flow that's built on top of the OAuth 2.0 standard. |
| Supported only for the Salesforce external client app framework. Also, the only way to configure external client app settings for this flow is via Metadata API. | Supported for both the Salesforce external client app and connected app frameworks. |
| For security, this flow always requires a client attestation JWT. Salesforce uses the client attestation JWT to validate that the app was developed by your company. | For security, requires either authentication or reCAPTCHA, but not a client attestation JWT. |

Before setting up this flow, complete these steps.

- [Complete prerequisites for headless identity](https://help.salesforce.com/s/articleView?id=xcloud.headless_identity_prerequisites.htm&release=264.0.0&type=5 "Before you get started with a Headless Identity implementation for your off-platform apps, cross off these prerequisites in Salesforce.").
- [Generate a client attestation JWT](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_auth_challenge_generate_jwt.htm&release=264.0.0&type=5 "When using headless identity flows that implement the OAuth 2.0 for First-Party Applications draft standard, use a client attestation JWT to prove that apps sending requests to Salesforce are first-party apps created by your company.").
- [Configure a Salesforce external client app](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_eca_auth_challenge.htm&release=264.0.0&type=5 "To develop headless identity flows that use the OAuth 2.0 for First-Party Applications draft standard, configure an external client app. For these flows, you must configure your external client app via Metadata API. Use these steps to configure an app for headless username-password login, passwordless login, and registration.").
- [Configure Experience Cloud settings](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_auth_challenge_experience_settings.htm&release=264.0.0&type=5 "Before you build headless username-password login, passwordless login, and registration flows using the OAuth 2.0 for First-Party Applications draft protocol, configure Experience Cloud settings on the Login & Registration page.").

By default, users enter their username to log in. To give users more options, set up headless user discovery. For example, develop a flow where users enter their email address, phone number, or even an order number. See [Headless Login without a Username](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_headless_discovery.htm&type=5&language=en_US).

Here's an overview of how the flow works.

- Step 1: An end user goes to your first-party app and logs in via their username and password. Or, if you're using headless user discovery, they enter an identifier such as an email address, phone number, or order number, along with their password.
- Step 2: Your first-party app mints a client attestation JWT and generates parameters for the Proof Key for Code Exchange (PKCE) extension.
- Step 3: To get an authorization code, your first-party app sends a headless POST request to the services/oauth2/v1/authorization\_challenge endpoint on your Experience Cloud site. The request includes a client attestation JWT along with the user's credentials.
- Step 4: To confirm that your first-party app sent the request, Salesforce validates the client attestation JWT and then validates the other parameters.
- (Optional) If you're using headless user discovery, your Apex handler finds the user based on the identifier that they used to log in. If the user credentials are valid and the user has a verified email address or phone number, the login proceeds.
- Step 5: If the request is successful, Salesforce returns an authorization code.
- Step 6: To exchange the code for an access token, your first-party app sends a request to the /services/oauth2/token endpoint.
- Step 7: Salesforce returns a token response containing the access token.
- Step 8: Your first-party app processes the access token and creates the user's session.
- Step 9: The end user is now logged in and performs an action in your app that requires access to a protected Salesforce resource.
- Step 10: Your first-party app makes an authenticated call to a Salesforce API.
- Step 11: The user can now access their Salesforce data in your first-party app.

## Step 1: End User Opens First-Party App and Logs In

An end user opens your first-party app intending to log in. In your app, your login form appears showing username and password fields and a login button. Salesforce doesn’t provide this login form. Its look and feel are up to you. Your user enters their username and password and clicks the login button.

## Step 2: First-Party App Mints a Client Attestation JWT and Generates `code_verifier` and `code_challenge` Values

The app [mints a client attestation JWT](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_auth_challenge_generate_jwt.htm&release=264.0.0&type=5 "When using headless identity flows that implement the OAuth 2.0 for First-Party Applications draft standard, use a client attestation JWT to prove that apps sending requests to Salesforce are first-party apps created by your company.").

The app also generates values for the PKCE parameters used to verify the authorization code.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note We strongly recommend that you always implement PKCE for this flow. Otherwise, you don't get its security benefits.

For more information on PKCE, see the specificationRFC 7636: Proof Key for Code Exchange by OAuth Public Clients provided by the [Internet Engineering Task Force (IETF)](https://datatracker.ietf.org/doc/rfc7636/).

The PKCE specification defined in [RFC 7636](https://datatracker.ietf.org/doc/html/rfc7636) also includes an optional `code_challenge_method` parameter that you can send in the authorization request. Salesforce ignores any value that you send in this parameter and defaults to `SHA256`.

## Step 3: First-Party App Headlessly Requests an Authorization Code

From the browser, your app sends the user's credentials, along with other parameters, to the services/oauth2/v1/authorization\_challenge endpoint on your Experience Cloud site via a headless POST request.

There are no required headers for this request. Optionally, to connect this flow to the headless guest flow, you can include a `Uvid-Hint` header with a JWT-based access token containing a unique visitor ID (UVID) value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Initial POST Request to Authorization Challenge Endpoint: Headers">
        <caption>Initial POST Request to Authorization Challenge Endpoint: Headers</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50316e322">Header</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50316e325">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50316e328">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e322 ">
              <code>Uvid-Hint</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e325 ">
              <p>No. If you implement the guest user flow on your app, you can optionally use
                this header to pass in a JWT-based access token containing a UVID tied to a guest
                user’s identity. By passing the <code>UVID</code> into a
                named user flow, you can carry contextual information from a guest user session,
                like the user’s cookie preferences, into a named user session.</p>
              <p style="margin-bottom:0;">Instead of passing
                a JWT-based token with a <code>UVID</code> in a header,
                you can also pass the plain <code>UVID</code> value in the
                request body.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e328 ">A JWT-based access token containing a <code>UVID</code>
              value, which is a Version 4 universally unique identifier (UUID) that’s generated
              and managed entirely by your app. To get an access token with a <code>UVID</code>, you must enable your external client app or
              connected app to issue JWT-based access tokens and implement the headless guest flow
              on your app.</td>

          </tr>
        </tbody>
      </table>

Include these parameters in the request body.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Initial POST Request to Authorization Challenge Endpoint: Body Parameters">
        <caption>Initial POST Request to Authorization Challenge Endpoint: Body Parameters</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50316e391">Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50316e394">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50316e397">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>code_challenge</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">Required if you required PKCE for your external client app. For this flow's
              security features to work correctly, we strongly recommend that you always require
              PKCE.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 ">
              <p>Specifies the SHA256 hash value of the <code>code_verifier</code> value in the token request. Set this parameter to help
                prevent authorization code interception attacks. The value must be Base-64 URL
                encoded as defined in <a href="https://tools.ietf.org/html/rfc4648#section-5" target="_blank">https://tools.ietf.org/html/rfc4648#section-5</a></p>
              <p>If a <code>code_challenge</code> is provided in the authorization
                request and a <code>code_verifier</code> is provided in
                the token request, Salesforce compares the two values. If the <code>code_challenge</code> is invalid or doesn’t match, the
                login fails with the <code>invalid_request</code> error
                code.</p>
              <p style="margin-bottom:0;">If the <code>code_challenge</code> is provided
                in the authorization request, but there’s no <code>code_verifier</code> in the token request, the login fails with the <code>invalid_grant</code> error code.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>username</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">Yes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 ">The username that the user submitted to your login form.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>client_id</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">Yes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 "> The consumer key of the external client app. </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>password</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">Yes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 ">The password that the user submitted to your login form.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>client_assertion</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">Yes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 ">The client attestation JWT that you generated, signed by the certificate
              configured for your external client app.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>recaptcha</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">
              <p>Required if these conditions apply to you:</p>
              <ul>
                <li>You enabled <strong> Require reCAPTCHA to access the OAuth 2.0 authorization
                    challenge endpoint for username-password login authorization flows</strong> in your
                  Experience Cloud Login &amp; Registration settings.</li>
                <li>You're using reCAPTCHA v2 or v3.</li>
              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 ">An encrypted token issued by the Google reCAPTCHA API when a user completes a
              reCAPTCHA challenge.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>recaptchaevent</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">
              <p>Required if these conditions apply to you:</p>
              <ul>
                <li>You enabled <strong> Require reCAPTCHA to access the OAuth 2.0 authorization
                    challenge endpoint for username-password login authorization flows</strong> in your
                  Experience Cloud Login &amp; Registration settings.</li>
                <li>You're using reCAPTCHA Enterprise.</li>
              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 ">
              <p>A JSON object containing these subparameters.</p>
              <ul>
                <li><code>token</code>—An encrypted token issued by the
                  Google reCAPTCHA API when a user completes a reCAPTCHA challenge.</li>
                <li><code>siteKey</code>—The Google reCAPTCHA site key. </li>
                <li>(Optional)<code>expectedAction</code>—The action that
                  you expect the user to take to initiate reCAPTCHA, such as <code>login</code>. This parameter maps to Google's <code>action</code> parameter.</li>
                <li><code>projectId</code>—The project ID from
                  Google.</li>
              </ul>
              <p style="margin-bottom:0;">For more information, see <a href="https://cloud.google.com/recaptcha/docs/setup-overview-web" target="_blank">Google's reCAPTCHA documentation</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>scope</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">No.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 ">
              <p>Permissions that define the type of protected resources that the external
                client app can access. You assign scopes to the external client app when you build
                it, and they’re included with the OAuth tokens during the authorization flow.</p>
              <p style="margin-bottom:0;">Use
                this parameter to request a subset of the scopes assigned to your external client
                app. If you don’t include this parameter, all scopes assigned to the app are
                requested</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>uvid_hint</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">
              <p>No. If you implement the guest user flow on your app, you can optionally use
                this parameter to pass in a <code>UVID</code> value tied to
                a guest user’s identity, carrying contextual information from a guest user session
                into a named user session.</p>
              <p style="margin-bottom:0;">Instead of passing the <code>UVID</code> in the request body, you can also pass it in a JWT-based token
                with a <code>UVID</code> via the <code>UVID-Hint</code> header.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 ">
              <p>A plain <code>UVID</code> value, which is a Version 4
                UUID that’s generated and managed entirely by your app. To get a <code>UVID</code>, you must enable your app to issue JWT-based
                access tokens and implement the headless guest flow on your app. You can optionally
                use this parameter to pass in a UVID value tied to a guest user’s identity, carrying
                contextual information from a guest user session into a named user
                session.</p>
              <p style="margin-bottom:0;">Instead of passing the UVID in the request body, you can also pass it
                in a JWT-based token with a UVID via the <code>UVID-Hint</code> header.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>login_hint</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">Required if you're using a headless user discovery Apex handler.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 ">An identifier that your Apex handler uses to find a user's Salesforce account.
              For example, collect a user's order number in your app and pass it in the <code>login_hint</code> parameter. We send the <code>login_hint</code> value straight to your Apex
              handler.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e391 ">
              <code>customdata</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e394 ">
              <p>Required if you're using a headless user discovery handler that handles custom
                data. For example, if you're also using the handler with a login flow that handles
                custom data, you must pass custom data in the forgot password flow.</p>
              <p style="margin-bottom:0;">Otherwise,
                it's optional but can be useful to help your handler find the user.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e397 ">A JSON string containing additional data that your Apex headless discovery
              handler uses to find a user's Salesforce account. For example, pass information
              about the user's locale.</td>

          </tr>
        </tbody>
      </table>

Here's an example request to the authorization challenge endpoint.

```
POST /services/oauth2/v1/authorization_challenge? HTTP 1.1
Host: MyExperienceCloudSite.my.site.com

username=janice.edwards@example.com&
password=*****&
client_assertion=******&
recaptcha=********&
scope=profile&
code_challenge=********
```

## Step 4: Salesforce Validates the Request

Salesforce first attempts to validate the client attestation JWT by validating that the signature passed in the `client_asssertion` parameter matches the signature for the certificate configured for the external client app.

If the client attestation JWT isn't valid, Salesforce returns an `invalid_attestation` error and you must resubmit the request with all of the parameters you originally submitted. Here's an example error response.

```
HTTP/1.1 403 Forbidden
Content-Type: application/json
Cache-Control: no-store

{
  "error": "invalid_attestation",
  "error_code": "client_attestation_failed"
}
```

If the client attestation JWT is valid, but there are other issues with the request, Salesforce returns an error response specifying what was wrong with the request. Here's an example response that's returned if the user submits the wrong username or password.

```
HTTP/1.1 403 Forbidden
Content-Type: application/json
Cache-Control: no-store

{
  "error": "authorization_required",
  "auth_session": "uY29tL2F1d*****",
  "error_code": "invalid_credentials"
}
```

The response includes an `auth_session` parameter that remains valid for 5 minutes after it's issued. During the timeframe while the `auth_session` is valid, you can use it to resubmit the request. In the corrected versions that you resubmit, include only the corrected values for the parameters that caused the request to fail. You must also resubmit the `password` with each request because Salesforce doesn't store it. But for other parameters, if they didn't cause the request to fail, you can leave them out. Salesforce already knows that you submitted these parameters because they're linked to the `auth_session`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note reCAPTCHA parameters don't get linked to the `auth_session`, but you can resubmit the request without them, unless they caused the request to fail.

Here are a few examples of common error scenarios. This list isn't comprehensive.

- The user submitted the wrong username or password. Resubmit the request with only the `username`, `password`, and `auth_session`.
- The reCAPTCHA token was incorrect. Resubmit the request with only the reCAPTCHA token, `password,` and `auth_session`.

After 5 minutes from when the auth session was issued, it doesn't work anymore and you get an `auth_session_invalid` error. In that case, resubmit the full request with all the parameters that you originally included.

## (Optional) Headless User Discovery Handler Finds the User

If you're using a headless user discovery handler, the handler takes the `login_hint` and `customdata`parameters and finds the associated user. The handler confirms that the email address or phone number for the user is verified.

For an example handler, see [Auth.HeadlessUserDiscoveryHandler](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_Auth_HeadlessUserDiscoveryHandler.htm).

## Step 5: Salesforce Returns an Authorization Code

When your request to the authorization challenge endpoint is successful—whether that happens on the first try or after several retries with the `auth_session`—Salesforce returns an authorization code. Here's an example of a successful authorization code response.

```
HTTP/1.1 200 OK
Content-Type: application/json;charset=UTF-8
Cache-Control: no-store

{
  "authorization_code": "uY29tL2F1d******"
}
```

## Step 6: Your App Exchanges the Authorization Code for an Access Token

After you get the authorization code, your app sends a request to the services/oauth2/token endpoint.

This request has no headers. Include these parameters in the request body.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Token Request: Body Parameters">
        <caption>Token Request: Body Parameters</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50316e841">Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50316e844">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50316e847">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e841 ">
              <code>code</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e844 ">Yes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e847 ">The authorization server creates an authorization code, which is a short-lived
              token, and passes it to the client after successful authentication. The client sends
              the authorization code to the authorization server to obtain an access token and,
              optionally, a refresh token.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e841 ">
              <code>client_id</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e844 ">Yes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e847 ">The consumer key of the external client app.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e841 ">
              <code>client_secret</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e844 ">Yes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e847 ">The consumer secret of the external client app. In this flow, it acts as a
              password that the app uses to access Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e841 ">
              <code>redirect_uri</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e844 ">Yes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e847 ">The URL where users are redirected after a successful authentication. The
              redirect URI must match one of the values in the external client app Callback URL
              field. Otherwise, the approval fails. This value must be URL encoded.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e841 ">
              <code>grant_type</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e844 ">Yes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e847 ">The type of validation that the app can provide to prove it’s a safe visitor.
              For this flow, the value must be <code>authorization_code</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e841 ">
              <code>code_verifier</code>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e844 ">Required if you required PKCE for your external client app. For this flow's
              security features to work correctly, we strongly recommend that you always require
              PKCE.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50316e847 ">
              <p>Specifies 128 bytes of random data with high entropy to make guessing the code
                value difficult. Set this parameter to help prevent authorization code interception
                attacks. The value must be base64url-encoded as defined in <a href="https://datatracker.ietf.org/doc/html/rfc4648#section-5" target="_blank">https://datatracker.ietf.org/doc/html/rfc4648#section-5</a>.</p>
              <p>If there’s a <code>code_verifier</code> value in the token request and a
                <code>code_challenge</code> value in the authorization
                request, Salesforce compares the two values. If the <code>code_verifier</code> is invalid or doesn’t match, the login fails with the
                <code>invalid_grant</code> error code.
              </p>
              <p style="margin-bottom:0;">If the
                <code>code_verifier</code> value is in the token
                request, but there’s no <code>code_challenge</code> value
                in the authorization request, the login fails with the <code>invalid_grant</code> error code.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Here's an example token request.

```
POST services/oauth2/token? HTTP 1.1
Host: MyExperienceCloudSite.my.site.com

code=********&
client_id=**********&
client_secret=*********&
redirect_uri=<callback_URL>&
grant_type=authorization_code&
code_verifier=*******
```

## Step 7: Salesforce Grants an Access Token

After validating the app’s credentials. Salesforce returns an access token. Here’s an example access token response in JSON format.

```
{
"access_token":"*******************",
"sfdc_community_url":"https://MyDomainName.my.site.com",
"sfdc_community_id":"0DBxxxxxxxxxxxx",
"signature":"ts6wm/svX3jXlCGR4uu+SbA04M6qhD1SAgVTEwZ59P4=",
"scope":"openid api",
"id_token":"XXXXXX",
"instance_url":"https://yourInstance.salesforce.com",
"id":"https://yourInstance.salesforce.com/id/00Dxxxxxxxxxxxx/005xxxxxxxxxxxx",
"token_type":"Bearer",
"issued_at":"1667600739962"
}
```

The access token response contains these parameters.

Token Response Parameters   
| Parameter | Required? | Description |
| --- | --- | --- |
| `access_token` | Yes. | OAuth token that an external client app uses to request access to a protected resource on behalf of the client application. Additional permissions in the form of scopes can accompany the access token. |
| `id` | Yes. | An identity URL that can be used to identify the user and to query for more information about the user. See [Identity URLs](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_using_openid.htm&type=5&language=en_US). |
| `id_token` | No. | A signed data structure that contains authenticated user attributes, including a unique identifier for the user and a timestamp indicating when the token was issued. It also identifies the requesting app. See [OpenID Connect specifications](https://openid.net/specs/openid-connect-basic-1_0-28.html). |
| `instance_url` | Yes. | A URL indicating the instance of the user’s org. For example, `https://yourInstance.salesforce.com/`. |
| `issued_at` | Yes. | A timestamp of when the signature was created, expressed as the number of milliseconds from 1970-01-01T0:0:0Z UTC. |
| `refresh_token` | No. | Token obtained from the web server, user-agent, or hybrid app token flow. This value is a secret. Take appropriate measures to protect it. This parameter is returned only if your external client app or connected app is set up with a `refresh_token` scope. |
| `signature` | Yes. | Base64-encoded HMAC-SHA256 signature signed with the `client_secret`. The signature can include the concatenated ID and `issued_at` value, which you can use to verify that the identity URL hasn’t changed since the server sent it. |
| `sfdc_community_url` | Yes. | The URL of the Experience Cloud site. |
| `sfdc_community_id` | Yes. | The user’s Experience Cloud site ID. |
| `state` | No. | The state requested by the client. This value is included only if the `state` parameter is included in the original query string. |
| `token_type` | Yes. | A `Bearer` token type, which is used for all responses that include an access token. |

## Step 8: App Creates the User’s Session

The app receives the access token response and creates the user’s session.

## Step 9: The User Is Logged In and Performs an Action in the App

The end user is now logged in, and they perform an action in your app that requires access to Salesforce data. For example, they click a button to view their order history, which is stored in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note When you set up your external client app or connected app for the Authorization Code and Credentials Flow, you set the Permitted Users policy to **Admin-approved users are pre-authorized** and configure which profiles or permission sets can access the app. With this policy, users access the app without authorizing it, so they don’t get an authorization screen prompting them to let the app access their data.

## Step 10: App Makes an Authenticated Call to a Salesforce Endpoint

To access the user’s Salesforce data, your app uses the access token to make an authenticated call to a protected Salesforce endpoint, such as a Salesforce API.

## Step 11: User Can Access Salesforce Data

The user can now access protected Salesforce data in your app. For example, they can see their order history. From the user’s perspective, the entire process from logging in to accessing their data happened without ever requiring them to leave the app.