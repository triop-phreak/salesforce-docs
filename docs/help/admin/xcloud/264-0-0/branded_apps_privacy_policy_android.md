---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a256889cc218da8ca4a0d0e1824d330ef0c9d8b7c805118919b9d159cb5d100c
title: Set Up Your Android App for Google’s Privacy Policy Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_privacy_policy_android.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_privacy_policy_android.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f9a6bc06c8786050bb5101817676d5f2934279e1c1263b82478a9ddd29f0596
description: Configure your Android app and Mobile Publisher project to meet Google’s privacy policy requirements.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Set Up Your Android App for Google’s Privacy Policy Requirements

Configure your Android app and Mobile Publisher project to meet Google’s privacy policy requirements.

To meet [Google Play’s privacy policy requirements](https://support.google.com/googleplay/android-developer/answer/10144311#safetysection), complete these privacy policy setup steps.

1. Write a privacy policy that contains your app’s name and the [disclosures required by Google Play](https://support.google.com/googleplay/android-developer/answer/10144311#safetysection). Make sure to list and describe all the [device permissions that you enable](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_user_permissions.htm&release=264.0.0&type=5 "Configure the permissions that your app needs in your Mobile Publisher project in Setup.") in your app’s Setup for Mobile Publisher project.
2. Publish your app’s privacy policy to a publicly accessible URL.
3. Google requires that links to your privacy policy are accessible from within your app. We recommend that you add a link to your privacy policy from these locations in your app.
    
    - The app’s login screen
    - The app’s User Profile menu
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note You can add the privacy policy as a User Profile menu item in two ways. One way is to [create a site page for your privacy policy](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_privacy_policy_create_page.htm&release=264.0.0&type=5 "In Experience Builder, you can create a privacy policy page and link to it from within your Mobile Publisher for Experience Cloud app.") in Experience Builder, and then [add the page as a menu item](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_privacy_policy_menu_item.htm&release=264.0.0&type=5 "In Experience Builder, you can customize the User Profile menu to include a menu item for your Mobile Publisher app’s privacy policy page."). If your privacy policy is published to a URL that’s outside your Experience Cloud site, another way to include your privacy policy in the User Profile menu is to [add the privacy policy’s external URL as a menu item](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_privacy_policy_menu_item.htm&release=264.0.0&type=5 "In Experience Builder, you can customize the User Profile menu to include a menu item for your Mobile Publisher app’s privacy policy page.").
4. In your app’s Setup for Mobile Publisher project, add a link to the privacy policy in the URL Management section’s In-App Browser URLs or External Browser URLs fields. This section determines how links to other sites open from your app.
    
    ![The In-App Browser URLs and External Browser URLs fields in Mobile Publisher Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/in_app_external_url_fields.png)
    
    Don’t enter the link in the WebView URLs or In App Shared Cookie Browser URLs fields. Those methods of opening a URL aren’t supported on the login screen.
5. Add a link to your privacy policy from your app’s Google Play store listing.
    
    For binary upload Android apps, see [Add a Privacy Policy for Binary Uploads](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_privacy_policy.htm&release=264.0.0&type=5 "For Android and iOS apps using the Binary Upload distribution method, update your app’s information with a link to the privacy policy.").
    
    For fully managed Android apps, add the link to your app’s Setup for Mobile Publisher project. Enter the link in the Store Presence section’s Privacy Policy URL field. Mobile Publisher uses this field to add the privacy policy link to your Google Play store listing.
    
    ![The Privacy Policy URL field in Mobile Publisher Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/privacy_policy_url_setup.png)