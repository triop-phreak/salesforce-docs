---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6db28c0e2707f7f8c9534144868e87001a35d2ac6c9ffda6b85604d4c95deaf
title: Migrating to Point of Sale Release App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_migrate_to_release_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_migrate_to_release_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0c28b0c3df6d9c45bce343071a8f7cafa5f3e34780d3576b487f4bd1feb5219
description: Migrate from the UAT app to the Point of Sale (POS) Release app. Confirm that you have received a TestFlight invite to access the new app.
products:
  - Commerce
release: "264"
---
# Migrating to Point of Sale Release App

Migrate from the UAT app to the Point of Sale (POS) Release app. Confirm that you have received a TestFlight invite to access the new app.

## Access Your Test Flight Invite

1. Search for the TestFlight email invitation to the Release app. The email label reads, "_Salesforce INC has invited you to test POS._"
2. Select View in TestFlight to view your redeem code. Save this code as you need it to download the Release app.

## Release App Download and Setup

1. Open the currently used PS POS app on your device.
2. Sync any offline activity or pending orders, if applicable.
3. Exit the app and go to the home screen of your device. Then, delete the app from your device. For customers using MDM, use it to delete the UAT-specific app and push the new TestFlight invite to the UAT devices.
4. Open the TestFlight app and go to the PS POS app entry details by scrolling to the bottom. Select **Stop Testing** to remove the PS POS app entry from TestFlight.
5. The screen asks you to redeem a code to download the Release app. Tap **Redeem**.
6. Enter your code which was listed in your TestFlight invite email
7. After successful redemption, the app refreshes again and you can access the new Release app. TestFlight labels the app as POS for the release app, but the app icon appears as PS POS. ![The new TestFlight PS POS app screen on your iOS device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ps_pos_testflight.jpg)
8. Exit this app, tap the newly-download PS POS app on your home screen, and scan the QR code in the CMS (**Store Management > Activate App**). Confirm thatyou've granted camera permissions to this new app in your iOS settings.
9. Enter an app token or select the default app.![The Staging Token dialogue box in the PS POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_enter_ps_pos_token.jpg)
10. On the next next screen, rapidly tap the upper right corner 6–7 times. This displays a window that has your new installation ID. Save this ID and follow the steps in this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_activate_pos_app.htm&release=264.0.0&type=5 "Activate your iOS device and register it as an in-store Point of Sale (POS) register. First, install the POS app by using your organization's approved distribution method.") to register the new device in CMS. If the register isn't activated in CMS, the app displays the ID on the Welcome to Register screen.![The POS app's Welcome Screen with the ID displayed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_unactiated_register_pos.jpg)
11. After successful registration, return to the PS POS app and log in. Proceed with testing as usual.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Re-pair all your hardware peripherals with the app, as this is a brand-new installation.

## Frequently Asked Questions (FAQs)

Address common questions about POS App migration, including email notifications, testing app versions, and handling old builds.

### Does migration trigger any email notifications besides the invitation to accept the Retail Cloud Release app developer account?

The only additional email triggered by migration is the new TestFlight invite from the Point of Sale Release developer account.

### If the change for app version 10.9.1 is made after I’ve started testing, how will that affect me testing 10.9.1?

Starting with app version 10.8.1, this is the only TestFlight version available for UAT. We won’t send UAT-specific app TestFlight invites for a version after we begin inviting merchants to the release app TestFlight.

### What happens to old builds post-migration?

Old builds remain on devices until manually deleted. See step #3 in [this section](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_migrate_to_release_app.htm&release=264.0.0&type=5) for instructions on how to delete old builds during migration.

### Do I use a new version? For example, if I am on version 9.8.1, do I only test the latest version after migration?

Yes, if you are testing version 10.8.1 or later, use the Release TestFlight. As this is not a rolling update, both apps aren’t available on TestFlight at the same time. TestFlight builds are only available for 90 days, so you can’t test version 9.8.1 anymore.

### What if I need an older release version for testing?

If you require a version 10.7.1 or earlier, the app team generates a new build within the current release cycle. The new version number will match the upcoming release version, while the build number retains the requested TestFlight version and build number. For example, if you request 10.7.1 26688 during the 10.8.1 release cycle, the new TestFlight entry has Version: 10.8.1 and Build: 10.7.1.26688. If the same request is made again after 90 days during the 10.11.1 release cycle, the updated entry has Version: 10.11.1 and Build: 10.7.1.26688.

For versions 10.8.1 or newer, if the build is still available on TestFlight, no action is needed, as TestFlight builds remain accessible for 90 days. However, if the build has expired, the app team generates a new build using the same versioning and build number scheme applied to 10.7.1 or earlier builds.