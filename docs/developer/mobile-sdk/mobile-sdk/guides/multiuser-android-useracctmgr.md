---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa273856c3c0a826e6141a4742e1d7eab2fc32c4a61d8fe11bf3ea38265d8555
title: UserAccountManager Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/multiuser-android-useracctmgr.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/multiuser-android-useracctmgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7b3f11213bd356ef4cb8cad488ef3c6b2ca2aa42dd1be6be72f941c2d770711
products:
  - Mobile App
---
# UserAccountManager Class

The `UserAccountManager` class provides methods to access authenticated accounts, add new accounts, log out existing accounts, and switch between existing accounts.

You don’t directly create instances of `UserAccountManager`. Instead, obtain an instance using the following call:

```java
SalesforceSDKManager.getInstance().getUserAccountManager();
```

## Methods

| Method                                                                     | Description                                                                                                                                            |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `public UserAccount getCurrentUser()`                                      | Returns the currently active user account.                                                                                                             |
| `public List<UserAccount> getAuthenticatedUsers()`                         | Returns the list of authenticated user accounts.                                                                                                       |
| `public boolean doesUserAccountExist(UserAccount account)`                 | Checks whether the specified user account is already authenticated.                                                                                    |
| `public void switchToUser(UserAccount user)`                               | Switches the application context to the specified user account. If the specified user account is invalid or null, this method launches the login flow. |
| `public void switchToNewUser()`                                            | Launches the login flow for a new user to log in.                                                                                                      |
| `public void signoutUser(UserAccount userAccount, Activity frontActivity)` | Logs the specified user out of the application and wipes the specified user’s credentials.                                                             |

**See Also**

- [UserAccount Class](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/multiuser-android-useracct.md)
