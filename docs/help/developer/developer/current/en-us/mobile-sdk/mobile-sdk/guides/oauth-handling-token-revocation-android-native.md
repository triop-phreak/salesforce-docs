---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96a249fbb2897d9aae0aab201604018ae7d802bc79024a037baa836897ca70b8
title: Refresh Token Revocation in Android Native Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/oauth-handling-token-revocation-android-native.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-handling-token-revocation-android-native.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cc86a8dd8d9da024a01d5c6c51276430c2449cdfc4be3e1e10628dad57426a6
products:
  - Mobile App
---
# Refresh Token Revocation in Android Native Apps

When a refresh token is revoked by an administrator, the default behavior is to automatically log out the current user. As a result of this behavior:

- Any subsequent REST API calls your app makes will fail.
- The system discards your user’s account information and cached offline data.
- The system forces the user to navigate away from your page.
- The user must log into Salesforce again to continue using your app.

These side effects provide a secure response to the administrator’s action.
