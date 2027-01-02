---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f675eb977b162595027393dd2787b1421fc581b070a11e42f2de3baa1054ef23
title: Configure Client Authentication with Private Key JWT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/slas-private-key-jwt.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-private-key-jwt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 628761c25eb83b2b9f853bdbc64a1ca9bb8fc18b2223f2bb8a91d7145dd1f629
products:
  - B2C Commerce
---
# Configure Client Authentication with Private Key JWT

OpenID Connect (OIDC) `private_key_jwt` client authentication is a secure method for the Salesforce Login API and Access Service (SLAS) to authenticate itself to a 3rd party identity provider (IDP). This method is a more secure alternative to using a shared secret and is a common choice in environments that require high-security authentication.

## Private Key JWT

Instead of sending a shared secret, SLAS uses a JSON Web Token (JWT) that's signed with its private key. The third-party IDP then verifies the signature of this JWT using a corresponding public key that SLAS has registered with the IDP. This process ensures strong authentication by leveraging asymmetric cryptography, which helps prevent shared secret risks and reduces the chances of leaks or breaches.

![Private Key JWT authentication flow](https://developer.salesforce.com/docs/media/commerce-api/slas-private-key-jwt-flow.png '{"class": "image-md"}')

### Private Key JWT Assertion

The JWT assertion crafted by SLAS includes several required claims:

- `iss` (Issuer) and `sub` (Subject): Both contain the third-party IDP's `client_id`.
- `aud` (Audience): The token endpoint of the third-party IDP.
- `exp` (Expiration Time): The JWT's expiration time.
- `iat` (Issued at Time): The timestamp when the JWT was created.
- `jti` (JWT Id): A unique identifier for the token to prevent replay attacks.

## 1. Configure Client IDP for Private Key JWT

First, configure your client IDP for `private_key_jwt` authentication. For example, if you use Okta, follow these steps.

1. Create an Okta application that uses Public Key / Private Key client authentication.
2. Make sure that your Okta application public key configuration is set to save keys in Okta.

## 2. Configure with SLAS Admin User Interface

To configure `private_key_jwt` authentication, use the SLAS Admin UI to create a key pair and get a public key for the 3rd party IDP.

1. Go to the **IDPs** tab.
2. Select **Add Idp**.
3. Add all applicable information.
   1. Enter your URLs and scopes. To autofill these fields, enter you 3rd party IDP’s OIDC Well-Known URL. For example, https://accounts.google.com/.well-known/openid-configuration. Then click **Search and Populate URLs**.
   2. Select a tenant from the dropdown menu.
   3. In the **Idp name** field, enter the name of your 3rd party IDP.
   4. In the **Secret** field, enter NA. A secret isn’t needed, but SLAS requires a placeholder value.
   5. In the **Idp Client Id** field, enter the client ID from your 3rd party IDP.
   6. In the **Client Type** field, select `client_private_jwt` from the dropdown menu.
   7. In the **Key Algorithm** field, select a key pair algorithm from the dropdown menu. If unspecified, the default value is `RS256`.
   8. In the **Login Merge Claims** field, enter space separated IDP supported userInfo claims.
4. Click **Add** to save your configuration. SLAS now creates the public and private key pair using the selected key algorithm.
5. Copy the resulting public key (Public Json Web Key) and register it in your 3rd party IDP for use in validating the JWT that is created and sent by SLAS in the /token request.
6. On your authenticate call to SLAS, make sure that the hint query parameter matches the new IDP. See [Authorize customer](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=authorizeCustomer).

## Rotate the JWT Keys

To rotate the JWT key pair for an IDP, use the SLAS Admin UI to switch the client type to `client_secret` and then back to `client_private_jwt`. This action rotates the key pair and creates a new public key.

1. Go to the Idps tab.
2. Click **Edit** for the IDP that you want to rotate keys for.
   1. In the **Client Type** field, select `client_secret` from the dropdown menu.
   2. Click **Save**.
3. Click **Edit** again for the same IDP.
   1. In the **Client Type** field, select `client_private_jwt` from the dropdown menu.
   2. In the **Key Algorithm** field, select a key pair algorithm from the dropdown menu. If unspecified, the default value is `RS256`.
   3. Click **Save**.
4. Copy the resulting public key (Public Json Web Key) and register it in your 3rd party IDP.
