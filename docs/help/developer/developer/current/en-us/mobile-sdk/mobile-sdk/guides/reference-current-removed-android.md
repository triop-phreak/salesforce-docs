---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8a19b055ba5e286ca6ac4c23a212accc49c77a16f75fc02a43c4a0bf9169761
title: Android APIs Removed in Mobile SDK 14.0
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/reference-current-removed-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-current-removed-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77752a92a079494f6e84c715c32872a0400ff7b414f4aa564d6462bbee59da2a
products:
  - Mobile App
---
# Android APIs Removed in Mobile SDK 14.0

These lists show Mobile SDK objects and artifacts for Android that were removed in Mobile SDK 14.0.

## ClientManager

```
public ClientManager(Context ctx, String accountType, boolean revokedTokenShouldLogout)
```

```
public RestClient peekRestClient(UserAccount user)
```

```
public RestClient peekRestClient(Account acc)
```

```
public RestClient peekUnauthenticatedRestClient()
```

```
public void getUnauthenticatedRestClient(Activity activityContext, RestClientCallback restClientCallback)
```

```
public void invalidateToken(String lastNewAuthToken)
```

```
public Account getAccountByName(String name)
```

```
public Account[] getAccounts()
```

```
public void removeAccounts(Account[] accounts)
```

```
public void removeAccount(Account acc)
```

```
public Bundle createNewAccount(UserAccount userAccount)
```

```
public Bundle createNewAccount(String accountName, String username, String refreshToken,
String authToken, String instanceUrl, String loginUrl, String idUrl, String clientId,
String orgId, String userId, String communityId, String communityUrl, String firstName,
String lastName, String displayName, String email, String photoUrl, String thumbnailUrl,
Map<String, String> additionalOauthValues, String lightningDomain, String lightningSid,
String vfDomain, String vfSid, String contentDomain, String contentSid, String csrfToken,
Boolean nativeLogin, String language, String locale)
```

```
public String getAccountType()
```

```
public AccountManager getAccountManager()
```

## SalesforceSDKManager

```
fun logout(frontActivity: Activity?, showLoginPage: Boolean = true)
```

```
fun getClientManager(jwt: String?, url: String?): ClientManager
```

```
fun shouldLogoutWhenTokenRevoked()
```

## BiometricAuthenticationManager

```
fun presentOptInDialog(fragmentManager: FragmentManager)
```

## BiometricAuthOptInPrompt

```
class BiometricAuthOptInPrompt
```

## HybridApp

```
public class HybridApp extends Application
```

## PushService

```
USER_ACCOUNT
```
