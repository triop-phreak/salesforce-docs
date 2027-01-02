---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2244b97127ea83f85fbe258aea555ddd06781304688adcdf27833d51897f3eae
title: Check a User's Mobile Push Registrations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-check-user-device-registrations.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-check-user-device-registrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c01772fc716071ca4a4366951723eb10535b1935d91cf440b2cb09a7509d9c2d
products:
  - Mobile App
---

# Check a User's Mobile Push Registrations

From a User page in your organization, an administrator can easily check which of the user’s devices are currently registered for push notifications. Checking the registrations may help you troubleshoot push notification failures.

1.  In Setup, enter `Users` in the `Quick Find` box, then select **Users**.

2.  Select a user’s name from the Full Name column.

3.  Under User Detail, click **View** next to Mobile Push Registrations.

## Result

**note:** If a device you expected doesn’t appear in the list, it doesn’t necessarily mean that the device isn’t properly configured. Mobile push registrations are volatile and depend on the device state as well as the mobile app state.
