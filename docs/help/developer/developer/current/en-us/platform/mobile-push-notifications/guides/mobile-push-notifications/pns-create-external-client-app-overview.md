---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea6eaaad567fc4d303a1df9542878ee2c60ed70274f043bd79b1221b19b5f3de
title: Step 2. Creating an External Client App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-create-external-client-app-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-create-external-client-app-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 781a91ae0e4f09b5c666d2b44e8f87ea5bcc5cccc5df8dbfad18c7d924bc929c
products:
  - Mobile App
---

# Step 2. Creating an External Client App

Once you’ve registered your mobile app with the OS vendor’s push service, the next step is to create an external client app in Salesforce.

| Required Editions                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                                                                         |
| External Client Apps can be created in: **Group**, **Professional**, **Enterprise**, **Essentials**, **Performance**, **Unlimited**, and **Developer** Editions External Client Apps can be installed in: **All** Editions |

| User Permissions Needed                                                                      |                                                                                                                                     |
| -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| To read, create, update, or delete connected apps:                                           | Customize Application AND either Modify All Data OR Create, edit, and delete External Client Apps                                   |
| To update all fields except Profiles, Permission Sets, and Service Provider SAML Attributes: | Customize Application AND either Modify All Data OR Create, edit, and delete External Client Apps                                   |
| To update Profiles, Permission Sets, and Service Provider SAML Attributes:                   | Customize Application AND Modify All Data AND Manage Profiles and Permission Sets                                                   |
| To rotate the consumer key and consumer secret:                                              | Allow consumer key and secret rotation                                                                                              |
| To install and uninstall connected apps:                                                     | Customize Application AND either Modify All Data OR Create, edit, and delete External Client Apps                                   |
| To install and uninstall packaged connected apps:                                            | Customize Application AND either Modify All Data OR Create, edit, and delete External Client Apps AND Download AppExchange Packages |

**note:** Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017) for more details.

Use the Salesforce external client app to provide the registration certificate or token of your mobile client app so that Salesforce can send push notifications. Also, the external client app provides the unique API name that identifies the mobile app to send notifications to.

- **[Create an External Client App for Android](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-create-external-client-app-android.md)**

- **[Create an External Client App for Apple iOS](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-create-external-client-app-apple.md)**

- **[Testing Your External Client App Push Configuration](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-test-conn-app-push.md)**


    To run a quick test of your push notification setup, use the Send Test Notification page. Troubleshoot round-trip push notifications in a synchronous mechanism without having to configure custom notification types, Apex calls, or REST calls. You can also gain insights into what’s going on behind the scenes in the asynchronous environment of real-world push notifications.
