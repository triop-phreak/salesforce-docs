---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d0e4fab82a7124e862ff912a90a9382180dc25d5995f3a208a81a60f5e7c60b
title: Customize the Auth. Provider Apex Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-customize-auth-provider.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-customize-auth-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7beffdf9c9eb9f8a777ddbe9497d17a1328ba6b8a061e20574469f8c1dadcda3
products:
  - Mobile App
---
# Customize the Auth. Provider Apex Class

Use the Apex class for your Auth. Provider to define filtering logic that controls who may enter your Experience Cloud site.

1.  In Setup, enter `Apex Classes` in the Quick Find box, then select **Apex Classes**.

2.  Click **Edit** next to your Auth. Provider class. The default class name starts with “AutocreatedRegHandlerxxxxxx…”

3.  To implement the `canCreateUser()` method, simply return true.

    ```apex
    global boolean canCreateUser(Auth.UserData data) {
        return true;
    }
    ```

    This implementation allows anyone who logs in through Facebook to join your Experience Cloud site.

    **note:** If you want your Experience Cloud site to be accessible only to existing members, implement a filter to recognize every valid user. Base your filter on any unique data in the Facebook packet, such as username or email address, and then validate that data against similar fields in your Experience Cloud site members’ records.

4.  Change the `createUser()` code:

    1.  Replace “Acme” with `FineApps` in the account name query.

    2.  Replace the username suffix (“@acmecorp.com”) with `@fineapps.com`.

    3.  Change the profile name in the profile query (“Customer Portal User”) to `API Enabled`.

5.  In the `updateUser()` code, replace the suffix to the username (“myorg.com”) with `@fineapps.com`.

6.  Click **Save**.
