---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 182652169bca6fe33583b68df330f91cf4425aa85c9b22b382c0f5d8293a1770
title: Use the Login for Admin Option in the Salesforce Mobile App for Secure Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_mobile_admin_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_admin_login.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5ad4c2fe9b04ea6af360859bf92fa66daa6f59cd9a78a53ea6bc99c656467ab
description: "Meet new security requirements with ease using the Login for Admin option in the Salesforce mobile app. This new menu option enables phishing-resistant multi-factor authentication (MFA) by using advanced, browser-based authentication. When you log in as an admin, you can use passkeys: the fastest and most secure way to access your org. Simply enter your username, and the app prompts you to verify your identity with a passkey or password."
products:
  - Cross Cloud
release: "262"
---
# Use the Login for Admin Option in the Salesforce Mobile App for Secure Access

Meet new security requirements with ease using the Login for Admin option in the Salesforce mobile app. This new menu option enables phishing-resistant multi-factor authentication (MFA) by using advanced, browser-based authentication. When you log in as an admin, you can use passkeys: the fastest and most secure way to access your org. Simply enter your username, and the app prompts you to verify your identity with a passkey or password.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note If your Salesforce org is already configured with Advanced Authentication (Native Browser) and the application is using the My Domain login server for the org, then you don't have to use the Login for Admin option.

**Where:** This change applies to the Salesforce mobile app for iOS and Android.

**When:** This change will be available starting June 29, 2026.

**Who:** This feature is available to all Salesforce mobile app users, with the Login for Admin option designed for admin users who need to meet phishing-resistant MFA requirements.

**How:** To use Login for Admin, tap the Settings icon on the login screen and select **Login for Admin**. The app guides you through the secure authentication process, including registering or logging in with a passkey if your org has passkeys enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Starting in June 2026, all users see an updated login experience. After entering your username and tapping Log In, Salesforce prompts you to enter your password or use a passkey (if enabled). This streamlined two-step flow makes passwordless login easier and more secure.

![The Login for Admin option on the Salesforce mobile app log in screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_mobile_login_admin.png)

#### See Also

- [_Release Notes_: Prepare for Login Changes](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_login_changes.htm&language=en_US)
- [_Salesforce Developers_: Phishing-Resistant MFA via Login for Admin](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-whatsnew.html#phishing-resistant-mfa-via-login-for-admin)
- [_Knowledge Article_: Security-Related Product Updates to the Salesforce Platform: User Identity, Data Protection, and Access Controls](https://help.salesforce.com/s/articleView?id=005317465&type=1&language=en_US)