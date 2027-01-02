---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3537796eeaada9dca76d71169c22c6fa851066ebb81883be7c702da287b7ca4
title: Enable Push Notifications in a Salesforce Mobile SDK iOS App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-client-app-ios.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-client-app-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4aecaadb77bcedd98f0f113c57f213b88fa0ca6daa4897db8f3a0f2998a837d0
products:
  - Mobile App
---

# Enable Push Notifications in a Salesforce Mobile SDK iOS App

Salesforce Mobile SDK for iOS provides the `SFPushNotificationManager` class to handle push registration. To use it, import `<SalesforceSDKCore/SFPushNotificationManager>`. The `SFPushNotificationManager` class is available as a runtime singleton:

**Swift**

```nolang
PushNotificationManager.sharedInstance()
```

**Objective-C**

```nolang
[SFPushNotificationManager sharedInstance]
```

This class implements four registration methods:

**Swift**

```nolang
func registerForRemoteNotifications()

func application(_ application: UIApplication,
    didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data)

func registerSalesforceNotifications(completionBlock: (() → Void)?,
    fail: (() → Void)?)

func unregisterSalesforceNotifications(withCompletionBlock: UserAccount,
    completionBlock: (() → Void)?) // for internal use
```

**Objective-C**

```nolang
- (void)registerForRemoteNotifications;
- (void)didRegisterForRemoteNotificationsWithDeviceToken:
    (NSData*)deviceTokenData;
- (BOOL)registerForSalesforceNotifications; // for internal use
- (BOOL)unregisterSalesforceNotifications; // for internal use

```

Mobile SDK calls `registerForSalesforceNotifications` after login and `unregisterSalesforceNotifications` at logout. You call the other two methods from your `AppDelegate` class.

Mobile SDK 8.2 updates the push notification implementation to use the iOS `UNUserNotificationCenter` class. This class authorizes the calling app to receive push notifications from APNS. Mobile SDK iOS template apps request authorization for alerts, sounds, and badges.

To decode encrypted notifications, you extend the iOS `UNNotificationServiceExtension` class. Mobile SDK provides a special app template that includes the boilerplate extension code for you to copy. See [Handle Notification Encryption in Salesforce Mobile SDK Apps](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-encrypted-notifications.md).

1.  In your `AppDelegate` class, create an instance method named `- (void) registerForRemotePushNotifications`.


    1.  In this method, request authorization to receive push notifications.

        ```nolang
        - (void)registerForRemotePushNotifications {
            [[UNUserNotificationCenter currentNotificationCenter]
                requestAuthorizationWithOptions:(UNAuthorizationOptionSound |
                                                 UNAuthorizationOptionAlert |
                                                 UNAuthorizationOptionBadge)
                              completionHandler:^(BOOL granted,
                                                  NSError * _Nullable error) {
                if (granted) {

                } else {

                }

                if (error) {

                }
            }];
        }

        ```

    2.  If authorization is granted, call the `SFPushNotificationManager` `registerForRemoteNotifications` method. If authorization isn’t granted or the operation returned an error, log the appropriate error messages.

        ```nolang
        - (void)registerForRemotePushNotifications {
            [[UNUserNotificationCenter currentNotificationCenter]
                requestAuthorizationWithOptions:(UNAuthorizationOptionSound |
                                                 UNAuthorizationOptionAlert |
                                                 UNAuthorizationOptionBadge)
                              completionHandler:^(BOOL granted,
                                                  NSError * _Nullable error) {
                if (granted) {
                    // All good!
                    dispatch_async(dispatch_get_main_queue(), ^{
                       [[SFPushNotificationManager sharedInstance]
                           registerForRemoteNotifications];
                    });
                } else {
                    // Authorization not granted
                    [SFLogger d:[self class]
                        format:@"Push notification authorization denied"];
                }

                if (error) {
                    // Operation failed with error message
                    [SFLogger e:[self class]
                         format:@"Push notification authorization error: %@",
                                error];
                }
            }];
        }

        ```

2.  Call your `registerForRemotePushNotifications` in the `application:didFinishLaunchingWithOptions:` method.

    ```nolang
    - (BOOL)application:(UIApplication *)application
        didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
    {
        self.window = [[UIWindow alloc]
            initWithFrame:[UIScreen mainScreen].bounds];
        [self initializeAppViewState];

        [self registerForRemotePushNotifications];

        [[SFAuthenticationManager sharedManager]
            loginWithCompletion:self.initialLoginSuccessBlock
                        failure:self.initialLoginFailureBlock];

        return YES;
    }

    ```

    If registration succeeds, Apple passes a device token to the `application:didRegisterForRemoteNotificationsWithDeviceToken:` method of your `AppDelegate` class.

3.  In the `application:didRegisterForRemoteNotificationsWithDeviceToken:` method, register the device token from Apple with Mobile SDK’s push notification manager.


    1.  Call the `SFPushNotificationManager` `didRegisterForRemoteNotificationsWithDeviceToken:` method.

        ```nolang
        - (void)application:(UIApplication*)application
            didRegisterForRemoteNotificationsWithDeviceToken:
                (NSData*)deviceToken
        {
            [[SFPushNotificationManager sharedInstance]
                didRegisterForRemoteNotificationsWithDeviceToken:deviceToken];


        }

        ```

    2.  If the current user’s access token exists, call the `SFPushNotificationManager` `registerSalesforceNotificationsWithCompletionBlock:failBlock:` method.

        ```nolang
        - (void)application:(UIApplication*)application
            didRegisterForRemoteNotificationsWithDeviceToken:
                (NSData*)deviceToken
        {
            [[SFPushNotificationManager sharedInstance]
                didRegisterForRemoteNotificationsWithDeviceToken:deviceToken];

            if ([SFUserAccountManager sharedInstance].
                    currentUser.credentials.accessToken != nil) {
                [[SFPushNotificationManager sharedInstance]
                    registerSalesforceNotificationsWithCompletionBlock:nil
                                                             failBlock:nil];
            }
        }

        ```

4.  To log an error if registration with Apple fails, implement the `application:didFailToRegisterForRemoteNotificationsWithError:` method.

    ```nolang
    - (void)application:(UIApplication*)application
        didFailToRegisterForRemoteNotificationsWithError:
            (NSError*)error
    {
        // Example of an implementation
        [SFLogger e:[self class] format:@"Push notification authorization error: %@", error];
    }
    ```
