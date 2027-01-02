---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da0cbd272e4af25d4b205125ed2ade44f0f93e2d2215ea0a487de190f6b118ec
title: About Multi-User Support
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/multiuser-about.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/multiuser-about.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddd7665e7a21a63f641a5aaaca9fa753c890ab7c112904a8e28c2ce278114681
products:
  - Mobile App
---
# About Multi-User Support

Beginning in version 2.2, Mobile SDK supports simultaneous logins from multiple user accounts. These accounts can represent different users from the same organization, or different users on different organizations (such as production and sandbox, for instance.)

Once a user signs in, that user’s credentials are saved to allow seamless switching between accounts, without the need to re-authenticate against the server. If you don’t wish to support multiple logins, you don’t have to change your app. Existing Mobile SDK APIs work as before in the single-user scenario.

Mobile SDK assumes that each user account is unrelated to any other authenticated user account. Accordingly, Mobile SDK isolates data associated with each account from that of all others, thus preventing the mixing of data between accounts. Data isolation protects `SharedPreferences` files, SmartStore databases, `AccountManager` data, and any other flat files associated with an account.

## Example

For native Android, the `RestExplorer` sample app demonstrates multi-user switching:

For native iOS, the `RestAPIExplorer` sample app demonstrates multi-user switching:

The following hybrid sample apps demonstrate multi-user switching:

- **Without SmartStore:** `ContactExplorer`
- **With SmartStore:** `AccountEditor`
