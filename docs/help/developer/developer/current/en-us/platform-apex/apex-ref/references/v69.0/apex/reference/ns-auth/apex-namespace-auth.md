---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc0d2f56949711dab64e7a4dedb27a6502f9361e62f3f2a0a136d4645cd454d9
title: Auth Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/apex-namespace-auth.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-auth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 145a3e1f27041fcddc59a1e7f2ae86411a63bf63991b399b6c1df47b42ee4be2
products:
  - Salesforce Platform
---

# Auth Namespace

The `Auth` namespace provides an interface and classes for single sign-on into Salesforce and session security management.

The following is the interface in the `Auth` namespace.

-   **[AuthConfiguration Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/authconfiguration/apex-class-auth-authconfiguration.md#authconfiguration-class)**  


    Contains methods for configuring settings for users to log in to a Salesforce org using their authentication provider credentials instead of their Salesforce credentials. The authentication provider can be any authentication provider that supports the OpenID Connect protocol, such as Google, Facebook, or Twitter. Users log in to either an Experience Cloud site (`https://MyDomainName.my.site.com`) or your My Domain login URL (`https://MyDomainName.my.salesforce.com`, where MyDomainName is a placeholder value).

-   **[AuthProviderCallbackState Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/authprovidercallbackstate/apex-class-auth-authprovidercallbackstate.md#authprovidercallbackstate-class)**  


    Provides request HTTP headers, body, and query parameters to the `AuthProviderPlugin.handleCallback` method for user authentication. This class allows you to group the information passed in rather than passing headers, body, and query parameters individually.

-   **[AuthProviderPlugin Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/authproviderplugin/apex-interface-auth-authproviderplugin.md#authproviderplugin-interface)**  


    This interface is deprecated. For new development, use the abstract class `Auth.AuthProviderPluginClass` to create a custom OAuth-based authentication provider plug-in for single sign-on in to Salesforce.

-   **[AuthProviderPluginClass Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/authproviderpluginclass/apex-class-auth-authproviderpluginclass.md#authproviderpluginclass-class)**  


    Contains methods to create a custom OAuth-based authentication provider plug-in for single sign-on in to Salesforce. Use this class to create a custom authentication provider plug-in if you can’t use one of the authentication providers that Salesforce provides.

-   **[AuthProviderTokenResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/authprovidertokenresponse/apex-class-auth-authprovidertokenresponse.md#authprovidertokenresponse-class)**  


    Stores the response from the `AuthProviderPlugin.handleCallback` method.

-   **[AuthToken Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/authtoken/apex-class-auth-authtoken.md#authtoken-class)**  


    Contains methods for getting and revoking access and refresh tokens that are issued when a user logs in via a single sign-on (SSO) flow that uses an authentication provider, such as Facebook.

-   **[CommunitiesUtil Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/communitiesutil/apex-class-auth-communitiesutil.md#communitiesutil-class)**  


    Contains methods for getting information about an Experience Cloud user.

-   **[ConfigurableSelfRegHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/configurableselfreghandler/apex-interface-auth-configurableselfreghandler.md#configurableselfreghandler-interface)**  


    Gives you more control over how customers or partners self-register for your Experience Cloud site by creating a class that implements `Auth.ConfigurableSelfRegHandler`. You choose the user information to collect, and how users identify themselves—with their email address, phone number, or another identifier. When verified, you create a customer or partner user and log in the user to your Experience Cloud site.

-   **[ConfirmUserRegistrationHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/confirmuserregistrationhandler/apex-interface-auth-confirmuserregistrationhandler.md#confirmuserregistrationhandler-interface)**  


    Manages single sign-on (SSO) user mappings between Salesforce and a third-party identity provider. Use this interface to confirm user mappings before updating them.

-   **[ConnectedAppPlugin Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/connectedappplugin/apex-class-auth-connectedappplugin.md#connectedappplugin-class)**  


    Contains methods for extending the behavior of a connected app, for example, customizing how a connected app is invoked depending on the protocol used. This class gives you more control over the interaction between Salesforce and your connected app.

-   **[CustomOneTimePasswordDeliveryHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/customonetimepassworddeliveryhandler/apex-interface-auth-customonetimepassworddeliveryhandler.md#customonetimepassworddeliveryhandler-interface)**  


    To use a custom SMS provider to send one-time passwords (OTPs) for Experience Cloud identity verification, create a class that implements the `Auth.CustomOneTimePasswordDeliveryHandler` interface.

-   **[CustomOneTimePasswordDeliveryResult Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/customonetimepassworddeliveryresult/apex-enum-auth-customonetimepassworddeliveryresult.md)**  


    Indicates the status of an attempt to send a one-time password (OTP) to an external user via a custom messaging provider.

-   **[ExternalClientAppOauthHandler Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/externalclientappoauthhandler/apex-class-auth-externalclientappoauthhandler.md#externalclientappoauthhandler-class)**  


    Contains methods for extending the behavior of an external client app. For example, customize how an external client app is invoked depending on the protocol used. This class gives you more control over the interaction between Salesforce and your external client app.

-   **[GeneratedUserData Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/generateduserdata/apex-class-auth-generateduserdata.md#generateduserdata-class)**  


    Stores the output of the Generate User Data invocable action, which you can access in Flow Builder.

-   **[HeadlessSelfRegistrationHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/headlessselfregistrationhandler/apex-interface-auth-headlessselfregistrationhandler.md#headlessselfregistrationhandler-interface)**  


    Creates customer and partner users during the Headless Registration Flow.

-   **[HeadlessUserDiscoveryHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/headlessuserdiscoveryhandler/apex-interface-auth-headlessuserdiscoveryhandler.md#headlessuserdiscoveryhandler-interface)**  


    Use this interface to create a headless user discovery handler that you implement during headless login, passwordless login, and forgot password flows.

-   **[HeadlessUserDiscoveryResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/headlessuserdiscoveryresponse/apex-class-auth-headlessuserdiscoveryresponse.md#headlessuserdiscoveryresponse-class)**  


    Contains methods to describe the result of headless user discovery using a handler that implements the `Auth.HeadlessUserDiscoveryHandler` interface during headless login, passwordless login, and forgot password flows.

-   **[HttpCalloutMockUtil Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/httpcalloutmockutil/apex-class-auth-httpcalloutmockutil.md#httpcalloutmockutil-class)**  


    Contains a method to send fake HTTP callouts for classes in the `Auth` namespace.

-   **[IntegratingAppType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/integratingapptype/apex-enum-auth-integratingapptype.md)**  


    Specifies whether you’re integrating your app as a connected app or as an external client app in methods used in your customized Apex token exchange handler, which extends the `Auth.Oauth2TokenExchangeHandler` class.

-   **[InvocationContext Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/invocationcontext/apex-enum-auth-invocationcontext.md)**  


    The context in which the connected app is invoked, such as the protocol flow used and the token type issued, if any. Developers can use the context information to write code that is unique to the type of invocation.

-   **[JsonValueOutput Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/jsonvalueoutput/apex-class-auth-jsonvalueoutput.md#jsonvalueoutput-class)**  


    Stores the output of the Get User Data from JSON String invocable action, which you can access in Flow Builder..

-   **[JWS Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/jws/apex-class-auth-jws.md#jws-class)**  


    Contains methods that apply a digital signature to a JSON Web Token (JWT), using a JSON Web Signature (JWS) data structure. This class creates the signed JWT bearer token, which can be used to request an OAuth access token in the OAuth 2.0 JWT bearer token flow.

-   **[JWT Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/jwt/apex-class-auth-jwt.md#jwt-class)**  


    Generates the JSON Claims Set in a JSON Web Token (JWT). The resulting Base64-encoded payload can be passed as an argument to create an instance of the `Auth.JWS` class.

-   **[JWTBearerTokenExchange Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/jwtbearertokenexchange/apex-class-auth-jwtbearertokenexchange.md#jwtbearertokenexchange-class)**  


    Contains methods that POST the signed JWT bearer token to a token endpoint to request an access token, in the OAuth 2.0 JWT bearer token flow.

-   **[JWTUtil Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/jwtutil/apex-class-auth-jwtutil.md#jwtutil-class)**  


    Contains methods for validating a JSON Web Token (JWT) from an external identity provider as part of the OAuth 2.0 token exchange flow. Use these methods as part of the `validateIncomingToken` method in the `Auth.Oauth2TokenExchangeHandler` class.

-   **[LightningLoginEligibility Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/lightninglogineligibility/apex-enum-auth-lightninglogineligibility.md)**  


    Contains a Lightning Login eligibility value used by the `Auth.SessionManagement.getLightningLoginEligibility` method.

-   **[LoginDiscoveryHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/logindiscoveryhandler/apex-interface-auth-logindiscoveryhandler.md#logindiscoveryhandler-interface)**  


    Salesforce gives you the ability to log in users based on other verification methods than username and password. For example, it can prompt users to log in with their email, phone number, or another identifier like a Federation ID or device identifier. Login Discovery is available to these licenses: Customer Community, Customer Community Plus, External Identity, Partner Community, and Partner Community Plus.

-   **[LoginDiscoveryMethod Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/logindiscoverymethod/apex-enum-auth-logindiscoverymethod.md)**  


    Contains methods used to verify the user’s identity when the My Domain login process uses Login Discovery.

-   **[MyDomainLoginDiscoveryHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/mydomainlogindiscoveryhandler/apex-interface-auth-mydomainlogindiscoveryhandler.md#mydomainlogindiscoveryhandler-interface)**  


    The handler used to implement the My Domain Login Discovery page, which is an interview-based (two-step) login process. First the user is prompted for a unique identifier such as an email address or phone number. Then the handler determines (discovers) how to authenticate the user. Either the user enters a password or is directed to an identity provider’s login page.

-   **[Oauth2TokenExchangeHandler Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/oauth2tokenexchangehandler/apex-class-auth-oauth2tokenexchangehandler.md#oauth2tokenexchangehandler-class)**  


    Use this class to create a token exchange handler that validates tokens from an external identity provider and maps the token’s subject to a Salesforce user during the OAuth 2.0 token exchange flow. The handler can also be used to create users by setting up a new User object and returning it to Salesforce for automatic insertion.

-   **[OAuth2TokenExchangeType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/oauth2tokenexchangetype/apex-enum-auth-oauth2tokenexchangetype.md)**  


    Used during the OAuth 2.0 token exchange flow to specify the type of token that’s being exchanged for a Salesforce token.

-   **[OAuthRefreshResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/oauthrefreshresult/apex-class-auth-oauthrefreshresult.md#oauthrefreshresult-class)**  


    Stores the result of an `AuthProviderPluginClass` refresh method. OAuth authentication flow provides a refresh token that can be used to get a new access token. Access tokens have a limited lifetime as specified by the session timeout value. When an access token expires, use a refresh token to get a new access token.

-   **[OauthToken Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/oauthtoken/apex-class-auth-oauthtoken.md#oauthtoken-class)**  


    Contains a method to revoke OAuth access tokens and refresh tokens. This method supports opaque tokens and JSON Web Token (JWT)-based access tokens, including guest and named user JWT-based access tokens.

-   **[OauthTokenType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/oauthtokentype/apex-enum-auth-oauthtokentype.md)**  


    Specifies the type of Salesforce-issued OAuth 2.0 token being revoked in the `OauthToken.revokeToken` method.

-   **[RegistrationHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/registrationhandler/apex-auth-plugin.md#registrationhandler-interface)**  


    Salesforce provides the ability to use an authentication provider, such as Facebook© or Janrain©, for single sign-on into Salesforce.

-   **[SamlJitHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/samljithandler/apex-interface-auth-samljithandler.md#samljithandler-interface)**  


    Use this interface to control and customize Just-in-Time user provisioning logic during SAML single sign-on.

-   **[SessionManagement Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/sessionmanagement/apex-class-auth-sessionmanagement.md#sessionmanagement-class)**  


    Contains methods for verifying users’ identity, creating custom login flows, customizing security levels, and defining trusted IP ranges for a current session.

-   **[SessionLevel Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/sessionlevel/apex-enum-auth-sessionlevel.md)**  


    An `Auth.SessionLevel` enum value is used by the `SessionManagement.setSessionLevel` method.

-   **[TokenValidationResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/tokenvalidationresult/apex-class-auth-tokenvalidationresult.md#tokenvalidationresult-class)**  


    Contains methods that describe the result of the token validation performed by a token exchange handler using the `validateIncomingToken` method in the `Auth.Oauth2TokenExchangeHandler` class during the OAuth 2.0 token exchange flow.

-   **[UserData Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/userdata/apex-class-auth-userdata.md#userdata-class)**  


    Stores user information for authentication provider registration handlers, including handlers that implement the `Auth.RegistrationHandler` interface and handlers built using Flow Builder.

-   **[VerificationAction Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/verificationaction/apex-enum-auth-verificationaction.md)**  


    Indicates the method that you use to send a one-time password (OTP) to a user during the headless passwordless login flow.

-   **[VerificationMethod Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/verificationmethod/apex-enum-auth-verificationmethod.md)**  


    Contains the different ways users can identify themselves when logging in. You can use it to implement mobile-centric passwordless login pages and to self-register (and deregister) verification methods.

-   **[VerificationPolicy Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/verificationpolicy/apex-enum-auth-verificationpolicy.md)**  


    The `Auth.VerificationPolicy` enum contains an identity verification policy value used by the `SessionManagement.generateVerificationUrl` method.

-   **[VerificationResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/verificationresult/apex-class-auth-verificationresult.md#verificationresult-class)**  


    Contains the result of a verification challenge that you invoke when you create your own Verify page. The challenge can be initiated by either the [`System.UserManagement.verifyPasswordlessLogin`](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/usermanagement/apex-class-system-usermanagement.md#verifypasswordlessloginuserid-method-identifier-code-starturl) or [`System.UserManagement.verifySelfRegistration`](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/usermanagement/apex-class-system-usermanagement.md#verifyselfregistrationmethod-identifier-code-starturl) method.

-   **[Auth Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-auth/apex-auth-exceptions.md)**  


    The `Auth` namespace contains some exception classes.


