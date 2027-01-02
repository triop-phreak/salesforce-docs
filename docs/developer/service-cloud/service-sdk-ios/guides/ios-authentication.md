---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5d5d307a6ff05b0688e977898fa1e46abb19878dfda95eb233c292a5dcef909
title: Authentication with the Service Chat SDK for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/ios-authentication.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/ios-authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8503011e26e518e0ca26cf06eb76b3272e00bc438948a7975176c2d3c580b985
products:
  - Service Cloud
---

# Authentication with the Service Chat SDK for iOS

The Service Chat SDK provides an authentication mechanism that allows your users to access user-specific information in Service Cloud. To authenticate, create an `SCSAuthenticationSettings` object and pass it to the SDK.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

## Authentication Settings

Authentication with the Service Chat SDK uses an [`SCSAuthenticationSettings`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSAuthenticationSettings.html) object. Create this object with a client ID and a dictionary containing authentication settings. This authentication settings dictionary must contain a URL for your org (`SCSOAuth2JSONKeyInstanceUrl`) and an access token (`SCSOAuth2JSONKeyAccessToken`). If your OAuth2 flow supports refresh tokens, include a refresh token (`SCSOAuth2JSONKeyRefreshToken`) to the authentication settings.

In Swift:

```java
// Specify auth info
let myClientId: String = "CLIENT_ID_VALUE"
let authDictionary: [SCSOAuth2JSONKey: String] =
  [ .instanceUrl : "https://MYDOMAINNAME.my.salesforce.com",
    .accessToken : "ACCESS_TOKEN_VALUE" ]

// Create auth settings object
let authSettings = SCSAuthenticationSettings(oauth2: authDictionary,
                                             clientId: myClientId)
```

In Objective-C:

```java
// Specify auth info
NSString *myClientId = @"CLIENT_ID_VALUE";
NSDictionary<SCSOAuth2JSONKey, NSString*> *authDictionary =
  @{ SCSOAuth2JSONKeyInstanceUrl : @"https://URL_FOR_YOUR_ORG.com",
     SCSOAuth2JSONKeyAccessToken : @"ACCESS_TOKEN_VALUE" };

// Create auth settings object
SCSAuthenticationSettings *authSettings =
  [[SCSAuthenticationSettings alloc] initWithOAuth2Dictionary: authDictionary
                                                     clientId: myClientId];
```

If you're using the [Salesforce Mobile SDK](https://developer.salesforce.com/page/Mobile_SDK), we provide a helper method that allows you to construct an [`SCSAuthenticationSettings`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSAuthenticationSettings.html) object directly from the Mobile SDK user account. You can use this sample code after you've successfully logged in a user.

In Swift:

```java
// Get user account info from the Salesforce Mobile SDK
let identity: SFUserAccountIdentity =
  SFUserAccountIdentity(userId: myUserId, orgId: myOrgId)
let account: SFUserAccount =
  SFUserAccountManager.sharedInstance().userAccount(forUserIdentity: identity)!

// Create auth settings object from SFUserAccount
let authSettings = SCSAuthenticationSettings(mobileSDK: account)
```

In Objective-C:

```java
// Get user account info from the Salesforce Mobile SDK
SFUserAccountIdentity *identity =
  [SFUserAccountIdentityClass identityWithUserId:myUserId orgId:myOrgId];
SFUserAccount *account =
  [[SFUserAccountManagerClass sharedInstance] userAccountForUserIdentity:identity];

// Create auth settings object from SFUserAccount
SCSAuthenticationSettings *authSettings =
  [[SCSAuthenticationSettings alloc] initWithMobileSDKAccount:account];
```

**note:** For developers who plan to use the [Salesforce Mobile SDK](https://developer.salesforce.com/page/Mobile_SDK) for authentication, the [Mobile SDK Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.mobile_sdk.meta/mobile_sdk/intro.htm?search_text=SFUserAccount) contains [authentication](https://developer.salesforce.com/docs/atlas.en-us.mobile_sdk.meta/mobile_sdk/intro_oauth.htm) instructions. If you're using a Salesforce Experience Cloud site, be sure to configure the login endpoint as described in the Salesforce Mobile SDK documentation ([Configure the Login Endpoint](https://developer.salesforce.com/docs/atlas.en-us.mobile_sdk.meta/mobile_sdk/communities_login_endpoint.htm)). This documentation describes how to use the `SFDCOAuthLoginHost` property in your `info.plist` file to create a custom login URI.

If you plan to use remote push notification to alert the user when an event occurs in your org, call `registerForPushNotifications` on the [`SCSAuthenticationSettings`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSAuthenticationSettings.html) object. To learn more, see [Notifications with the Service Chat SDK for iOS](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/ios-push-notifications.md).

However you create an [`SCSAuthenticationSettings`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSAuthenticationSettings.html) object, pass it to the Service Chat SDK during the authentication flow.

## Authentication Flow

You can either authenticate on-demand when the SDK calls [`serviceCloud(shouldAuthenticateServiceType:completion:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCServiceCloudDelegate.html#/c:objc(pl)SCServiceCloudDelegate(im)serviceCloud:shouldAuthenticateServiceType:completion:>) in your [`SCServiceCloudDelegate`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCServiceCloudDelegate.html) implementation, or you can authenticate explicitly (that is, before the app attempts to show the relevant UI) using the [`setAuthenticationSettings(settings:forServiceType:completion:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html#/c:objc(cs)SCServiceCloud(im)setAuthenticationSettings:forServiceType:completion:>) method in the [`ServiceCloud`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html) shared instance.

With on-demand authentication, you perform the authentication asynchronously, after the SDK calls your [`serviceCloud(shouldAuthenticateServiceType:completion:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCServiceCloudDelegate.html#/c:objc(pl)SCServiceCloudDelegate(im)serviceCloud:shouldAuthenticateServiceType:completion:>) delegate method. Once authenticated, pass the [`SCSAuthenticationSettings`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSAuthenticationSettings.html) object to the completion block that you're given in the [`serviceCloud(shouldAuthenticateServiceType:completion:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCServiceCloudDelegate.html#/c:objc(pl)SCServiceCloudDelegate(im)serviceCloud:shouldAuthenticateServiceType:completion:>) method.

The following sequence diagram illustrates the basic authentication flow for on-demand authentication.

![OAuth on demand diagram](https://developer.salesforce.com/docs/media/service-sdk/ios-oauth-diagram-on-demand.png '{"class": "image-xl", "title": "On-Demand Authentication"}')

Alternatively, you can explicitly authenticate before any UI appears that requires authentication. Call the [`setAuthenticationSettings(settings:forServiceType:completion:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html#/c:objc(cs)SCServiceCloud(im)setAuthenticationSettings:forServiceType:completion:>) method in the [`ServiceCloud`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html) shared instance using the [`SCSAuthenticationSettings`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSAuthenticationSettings.html) object.

The following sequence diagram illustrates the authentication flow for explicit authentication.

![OAuth explicit diagram](https://developer.salesforce.com/docs/media/service-sdk/ios-oauth-diagram-explicit.png '{"class": "image-xl", "title": "Explicit Authentication"}')

To programmatically log out a user, call [`setAuthenticationSettings(settings:forServiceType:completion:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html#/c:objc(cs)SCServiceCloud(im)setAuthenticationSettings:forServiceType:completion:>) using `nil` for the [`SCSAuthenticationSettings`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSAuthenticationSettings.html) argument.

## Error Conditions

Implement [`serviceCloud(authenticationFailed:forServiceType:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCServiceCloudDelegate.html#/c:objc(pl)SCServiceCloudDelegate(im)serviceCloud:authenticationFailed:forServiceType:>) in your [`SCServiceCloudDelegate`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCServiceCloudDelegate.html) object to handle error conditions. The SDK calls this method if the access token expires, and for any other scenario that results in an authentication failure. If you return `true` or `YES`, the SDK assumes that you want to proceed, and it subsequently calls [`serviceCloud(shouldAuthenticateServiceType:completion:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCServiceCloudDelegate.html#/c:objc(pl)SCServiceCloudDelegate(im)serviceCloud:shouldAuthenticateServiceType:completion:>) to give you a chance to send updated authentication information. If you return `false` or `NO`, the SDK goes back to the guest user state.

The `error` argument in this method contains information about the error. The `code` property on this object contains the error code. The following errors are the most common error codes you can encounter:

| Error Code                                        | Description                                                                                                                                                                        |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SCServiceUserSessionExpiredOrInvalidError` (401) | Occurs when the session has expired or the ID is invalid. Use the refresh token to acquire another access token and then update the `account` property, as shown in the next step. |
| `SCServiceUserRequestRefusedError` (403)          | Occurs when the user does not have sufficient access for the request. Verify that the logged in user has sufficient credentials.                                                   |
| `SCServiceUserResourceNotFoundError` (404)        | Occurs when the requested resource was not found. Check the URI and other parameters for errors.                                                                                   |

See [Status Codes and Error Responses](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/errorcodes.htm) for a full set of possible error codes.

## Sample Code

The following sample code illustrates how to implement an [`SCServiceCloudDelegate`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCServiceCloudDelegate.html) object to handle authentication.

```java
class MyAuthHandler: NSObject, SCServiceCloudDelegate {

  override init() {
    super.init()

    // Subscribe to ServiceCloud events
    ServiceCloud.shared().delegate = self
  }

  /**
   Implementation of a `ServiceCloudDelegate` method that allows you to
   authenticate for a given service.
   */
  func serviceCloud(_ serviceCloud: ServiceCloud,
                    shouldAuthenticateServiceType service: SCServiceType,
                    completion: @escaping (SCSAuthenticationSettings?) -> Void) -> Bool {

    // Rather than scrutinize the service to see if we want to authenticate,
    // let's just assume that we always want to authenticate...

    // TO DO: Authenticate asynchronously
    let urlRequest = URLRequest.init(url: URL(string: "https://example.com/auth")!)
    URLSession.shared.dataTask(with: urlRequest) { (data, response, error) in

      // TO DO: Populate the `SCSAuthenticationSettings` object from the result.
      var authSettings: SCSAuthenticationSettings?

      // Call the completion block with the authentication settings (asynchronously)
      completion(authSettings)

    }.resume()

    // Tell the SDK that we do plan to authenticate
    return true
  }

  /**
   Implementation of a `ServiceCloudDelegate` method to handle authentication
   failure events.
   */
  func serviceCloud(_ serviceCloud: ServiceCloud,
                    authenticationFailed error: Error,
                    forServiceType service: SCServiceType) -> Bool {

    // For this example, let's not bother handling the error,
    // and just fall back to the guest user state...
    // TO DO: In your code, you should inspect this error.
    // If you want to handle the error, you could
    // return `true` and then you'd be called back in the
    // `shouldAuthenticateServiceType` method above.

    return false
  }
}
```
