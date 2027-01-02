---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 866a262a1bb54927a7e92bc69e78664bb9a5bc736e3e673fc3bad0f34b53b1a9
title: Handling Authentication Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-native-handling-auth-errors.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-native-handling-auth-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5addbbe5cbf58a83e0976be906c9fc59621590a3da9bdbee6a6a0fda4b114519
products:
  - Mobile App
---
# Handling Authentication Errors

| Swift                        | Objective-C                    |
| ---------------------------- | ------------------------------ |
| `UserAccountManager`         | `SFUserAccountManager`         |
| `UserAccountManagerDelegate` | `SFUserAccountManagerDelegate` |

Mobile SDK provides default error handlers that display messages and divert the app flow when authentication errors occur. In an error event, the user account manager iterates through its delegates and gives them the chance to handle the error.

To insert your own classes into this chain, implement the delegate protocol and override the following method:

**Swift:**

```swift
func userAccountManager(_ accountManager: UserAccountManager,
               didFailAuthenticationWith: Error,
                                    info: AuthInfo) -> Bool
{
    // Provide custom error handling
    //...
    return true
}
```

**Objective-C:**

```java
/**
 *
 * @param userAccountManager The instance of SFUserAccountManager
 * @param error The Error that occurred
 * @param info  The info for the auth request
 * @return YES if the error has been handled by the delegate.
 * SDK will attempt to handle the error if the result is NO.
 */
- (BOOL)userAccountManager:(SFUserAccountManager *)userAccountManager
                     error:(NSError*)error
                      info:(SFOAuthInfo *)info {
    // Provide custom error handling
    //...
    return YES;
}
```

A return value of `true` or `YES` indicates that the method handled the current error condition. In this case, the user account manager takes no further action for this error. Otherwise, the delegate did not handle the error, and the error handling process falls to the next delegate in the list. If all delegates return `false`, the user account manager uses its own error handler.

**note:** For authentication error handling, Mobile SDK historically used a customizable list of `SFAuthErrorHandler` objects in the `SFAuthenticationManager` shared object. `SFAuthenticationManager` is now deprecated. If you had customized the authentication error handler list, update your code to use `UserAccountManagerDelegate` (Swift) or `SFUserAccountManagerDelegate` (Objective-C).
