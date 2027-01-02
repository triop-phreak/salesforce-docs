---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc45482b7afee23c789eb5e7169a7c3ca8caf5b8121a8fdb736daed8e98d97d7
title: Auth Exceptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/apex-auth-exceptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-auth-exceptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a5f6b8735f3019dc2cfe5d6dc488db3e15fea1588457c7405c961e8c914ea73
products:
  - Salesforce Platform
---

# Auth Exceptions

The `Auth` namespace contains some exception classes.

All exception classes support built-in methods for returning the error message and exception type. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/exception/apex-classes-exception-methods.md).

The `Auth` namespace contains the following exception.

|Exception|Description|
|---------|-----------|
|`Auth.​AuthProviderPluginException`|Throw this exception to indicate that an error occurred when using the auth provider plug-in. Use to display a custom error message to the user. To get the error message and write it to debug log, use the `String getMessage()`.|
|`Auth.​ConnectedAppPlugin​Exception`|Throw this exception to indicate that an error occurred while running the custom behavior for a connected app. To get the error message and write it to debug log, use the `String getMessage()`.|
|`Auth.DiscoveryCustomErrorException`|Throw this exception to customize error messages that appear on Discovery logins and Configurable Self-Registration pages. An error message can have up to 200 characters. Use custom error exceptions to localize error messages. <br/>Include this exception in:<br/><ul><li>`Auth.MyDomainLoginDiscoveryHandler` to show a custom error message on the My Domain login page</li><li>`Auth.LoginDiscoveryHandler` to show an error message on the Experience Cloud site login page</li><li>`Auth.ConfigurableSelfRegHandler` to show an error message on the Experience Cloud site self-registration Verify page</li></ul><br/>The Verify page shows up if you configured self-registration with either an **Email** or **Text Message** verification method. If you didn’t set up sign-up with a verification method, the error message appears on the self-registration page.<br/>To get the error message and write it to debug log, use the `String getMessage()`.|
|`Auth.JWTBearerTokenExchange.​JWTBearerTokenExchangeException​`|Throw this exception to indicate a problem with the response from the token endpoint in the JWTBearerTokenExchange class. This exception occurs during the OAuth 2.0 JWT bearer token flow when the HTTP response:<ul><li>Fails to return an access token</li><li>Isn’t in JSON format</li><li>Returns a response code other than a 200 “OK” success code</li></ul><br/>To get the error message and write it to debug log, use the `String getMessage()`.|
|`Auth.JWTValidationException`|Throws this exception to indicate failure to validate a JWT using methods in the `JWTUtil` class. This exception occurs during the OAuth 2.0 token exchange flow in these scenarios.<ul><li>Can’t parse the JWT</li><li>Can’t validate the JWT using a certificate, a public key, or the remote keys endpoint, depending on which method you use</li></ul>|
|`Auth.LoginDiscoveryException`|Throw this exception to indicate that an error occurred when executing the Login Discovery handler. For an example, see LoginDiscoveryHandler Example Implementation. To get the error message and write it to debug log, use the `String getMessage()`.|
|`Auth.VerificationException`|Throw this exception to trigger verification based on the passed-in policy. You can throw this exception in an Apex trigger or Visualforce controller. The system automatically sends you to the verification endpoint, if possible.<br/>You can’t catch this exception. The exception immediately triggers the verification.|

## Examples

This example uses `AuthProviderPluginException` to throw a custom exception in a custom authentication provider implementation. Use this exception if you want the end user to see a specific message, passing in the error message as a parameter. If you use another exception, users see a standard Salesforce error message.


```apex
global override Auth.OAuthRefreshResult refresh(Map<string,string> authProviderConfiguration,String refreshToken){
            HttpRequest req = new HttpRequest();
            String accessToken = null;
            String error  = null;
            try {
            
            // DEVELOPER TODO: Make a refresh token flow using refreshToken passed 
            // in as an argument to get the new access token
            // accessToken = ... 
            } catch (System.CalloutException e) {
            error = e.getMessage();
            }
            catch(Exception e) {
            error = e.getMessage();
            throw new Auth.AuthProviderPluginException('My custom error');
            }
            
            return new Auth.OAuthRefreshResult(accessToken,refreshToken, error);                
            }
```

This example uses `Auth.VerificationException` to trigger verification if a user attempts to create an account without a high assurance session.


```apex
trigger testTrigger on Account (before insert) {
    Map<String, String> sessionMap = auth.SessionManagement.getCurrentSession();
    if(!sessionMap.get('SessionSecurityLevel').equals('HIGH_ASSURANCE')) {
        throw new Auth.VerificationException(
            Auth.VerificationPolicy.HIGH_ASSURANCE, 'Insert Account');
    }
}
```

