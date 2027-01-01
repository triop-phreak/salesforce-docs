---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f928f4c2c11dc2d1baddbb47a611947405452dd849dbda18e4515af62bd8a1c
title: Get the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_get_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_get_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09ce7ef336f84654e850c256476119a5770a66a0ac9701321a8858190b3f4c73
description: The Field Service mobile app is available to users with the Field Service Mobile license and a supported Android or iOS device. Learn how to install the app and log in.
products:
  - Field Service
release: "264"
---
# Get the Field Service Mobile App

The Field Service mobile app is available to users with the Field Service Mobile license and a supported Android or iOS device. Learn how to install the app and log in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

1. To get the app, search for Field Service in the [Google Play Store](https://play.google.com/store/apps/details?id=com.salesforce.fieldservice.app) or the [iOS App Store](https://apps.apple.com/us/app/field-service-lightning/id1163307568) on your mobile device.
2. Open the app and log in. If prompted, create a passcode for an added level of security. If your Salesforce admin allows logins only through a company-specific login URL such as mycompany.my.salesforce.com, you must log in with a custom domain. To specify production or sandbox, click the gear icon in the top right of the login screen, or press + to enter a custom domain.
    
    If you’re an Experience Builder site user, the first login is slightly different. On the initial login screen, click the settings button in the top right, and then add a connection with the URL of your site. You can find the URL in Setup under Digital Experiences. If you're on an iOS device, omit https:// when entering the site URL.
    
    If you see a prompt that says FieldServiceApp Wants to Use salesforce.com to Sign In, accept it to log in to the app. For custom logins, see [Customize the Apex Login Controller](https://help.salesforce.com/s/articleView?id=experience.external_identity_customize_login_controller.htm&type=5&language=en_US).
3. When you open the app for the first time, you receive several device permission requests. Approve the requests to let the app:
    - Send you notifications.
    - Access your basic information.
    - Always access your location, which is used in the app’s mapping functionality and geolocation tracking for scheduling. Always means that your location is tracked when you’re using the app and when it’s running in the background. If the app isn’t running in the background or you’re logged out, your location isn’t tracked.
    - Access your camera.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note When using the iOS app with iOS 13 or later, the location permission request allows the app to track the location only while the app is being used. To track the location while the app is in the background, set this value to Always from the device’s Settings app (**Settings** | **Field Service** | **Location**).

#### See Also

- [Technical Requirements for the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_requirements.htm&release=264.0.0&type=5 "Optimize your Field Service mobile app by following these technical specifications for peak performance and stability. These recommendations ensure prolonged usability and prevent common mobile device issues for organizations managing large mobile fleets.")
- [Give Users Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_perms_standard.htm&release=264.0.0&type=5 "To give your mobile workforce access to the Field Service mobile app, set them up with the right user license and permissions. These steps also apply to Experience Builder site users.")
- [Customize the Apex Login Controller](https://help.salesforce.com/articleView?id=experience.external_identity_customize_login_controller.htm&type=5&language=en_US)