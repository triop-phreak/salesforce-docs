---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf2953aa89e21d93a389b729c25ef414d53984a333a3bf42b9ead0718bcf09cf
title: OpenID Connect
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/openid_auth.md
canonical_url: https://help.tableau.com/current/online/en-us/openid_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63c704fdce984947869a77c4bf4283082df221c9a186b9a1b01559dbe6e667df
description: Understand how Tableau Cloud supports OpenID Connect (OIDC) for single sign-on (SSO).
---
[Skip to main content](#main-content)

# OpenID Connect

You can configure Tableau Cloud or Tableau Cloud Manager (TCM) to support OpenID Connect (OIDC) for single sign-in (SSO). OIDC is a standard authentication protocol that lets users sign in to an identity provider (IdP) such as Google or Salesforce. After they've successfully signed in to their IdP, they are automatically signed in to Tableau Cloud or TCM.

Configuring OIDC involves several steps. The topics in this section provide general information about using Tableau Cloud or TCM with OIDC, and provide a sequence for configuring the IdP and Tableau Cloud or TCM.

**Note:** Separate setup and app integration is required to enable OIDC authentication for Tableau Cloud and TCM.

To configure OIDC using the Tableau REST API, see [OpenID Connect Authentication Methods](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_openid_connect.htm) in the Tableau REST API Help. **Note:** Applies to Tableau Cloud only.

## Authentication overview

This section describes the OpenID Connect (OIDC) authentication process with Tableau Cloud or TCM.

![](/tableau/current/en-us/online/en-us/Img/openid_auth_overview_cloud.png)

1\. A user attempts to log in to Tableau Cloud or TCM from a client computer.

2\. Tableau Cloud redirects the request for authentication to the IdP gateway.

3\. The user is prompted for credentials and successfully authenticates to the IdP. The IdP responds with a redirect URL back to Tableau Cloud or TCM. The redirect URL includes an authorization code for the user.

4\. The client is redirected to Tableau Cloud or TCM and presents the authorization code.

5\. Tableau Cloud or TCM presents the client's authorization code to the IdP along with its own client credentials. Tableau Cloud or TCM is also a client of the IdP. This step is intended to prevent spoofing or man-in-the-middle attacks.

6\. The IdP returns an access token and an ID token to Tableau Cloud or TCM.

- JSON Web Token (JWT) validation: By default Tableau performs a validation of the IdP JWT. During discovery, Tableau retrieves the public keys specified by the `jwks_uri` in the IdP configuration discovery document. Tableau validates the ID token for expiry and then verifies the JSON web signature (JWS), the issuer (IdP), and the client ID. You can learn more about the JWT process in the OIDC documentation, [10\. Signatures and Encryption](http://openid.net/specs/openid-connect-core-1_0.html#SigEnc), and the IETF proposed standard, [JSON Web Token](https://tools.ietf.org/html/rfc7519). We recommend leaving JWT validation enabled, unless your Idp does not support it.
- The ID token is a set of attribute key-pairs for the user. The key-pairs are called _claims_. Here is an example IdP claim for a user:
    
    "sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5"
    "email"                   : "alice@example.com",
    "email\_verified"          : true,
    "name"                    : "Alice Adams",
    "given\_name"              : "Alice",
    "family\_name"             : "Adams"

7\. Tableau Cloud or TCM identifies the user from the IdP claims and completes the authentication request from step 1. Tableau Cloud can be configured to use different claims for this process. See [Requirements](https://help.tableau.com/current/online/en-us/openid_auth_server_config.htm#requirements).

8\. Tableau Cloud or TCM authorizes the user.

## How Tableau works with OpenID Connect

OpenID Connect (OIDC) is a flexible protocol that supports many options for the information that's exchanged between a service provider (here, Tableau Cloud or TCM) and an IdP. The following list provides details about the Tableau Cloud and TCM implementation of OIDC. These details can help you understand what types of information Tableau Cloud or TCM sends and expects, and how to configure an IdP.

- Tableau Cloud and TCM supports only the OpenID Authorization Code Flow as described in the [OpenID Connect final specification](http://openid.net/specs/openid-connect-core-1_0.html) in the OpenID Connect documentation.
- Tableau Cloud and TCM relies on using discovery or a provider URL to retrieve the IdP metadata.
- Tableau Cloud and TCM supports the `client_secret_basic` (default) and `client_secret_post` client authentication, and other parameters specified in the OpenID Connect specification. These can only be configured using the Tableau REST API.

## Dynamic group membership in OIDC claims

**Note:** Applies to Tableau Cloud only.

Beginning in June 2024, if OIDC authentication is configured and the capability’s setting enabled, you can dynamically control group membership through custom claims included in the JSON Web Token (JWT) sent by the identity provider (IdP).

When configured, during user authentication, the IdP sends the OIDC assertion that contains two custom group membership claims: group (`https://tableau.com/groups`) and group names (for example, "Group1" and "Group2") to assert the user into. Tableau validates the assertion and then enables access to the groups and the content whose permissions are dependent on those groups.

For more information, see [Dynamic group membership using assertions](https://help.tableau.com/current/online/en-us/to_add_users_groups.htm#assertions).

**Example JWT**

"sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5",
"email"                   : "alice@example.com",
"email\_verified"          : true,
"name"                    : "Alice Adams",
"given\_name"              : "Alice",
"family\_name"             : "Adams",
"https://tableau.com/groups": \["Group1", "Group2"\]

## User attributes in OIDC claims

**Note:** Applies to Tableau Cloud only.

Beginning in October 2025 (Tableau 2025.3), when configured and the capability's setting is enabled, you can pass users attribute claims in the JSON Web Token (JWT) sent by the identity provider (IdP) to Tableau Cloud during sign-in. These user attributes can be used with Tableau's user attribute functions `(USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`) to dynamically control and customize content. Tableau validates the claims and then enables access to the content.

For more information, see [Customize and control data access using user attributes](https://help.tableau.com/current/online/en-us/openid_auth_server_config.htm#user_attributes).

**Example JWT**

"sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5",
"email"                   : "alice@example.com",
"email\_verified"          : true,
"name"                    : "Alice Adams",
"given\_name"              : "Alice",
"family\_name"             : "Adams",
"region"                 : \["South", "South West"\]

## Other articles in this section