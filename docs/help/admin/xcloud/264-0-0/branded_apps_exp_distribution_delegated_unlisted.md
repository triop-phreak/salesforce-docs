---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b773af4b5cde8d4b00e96cfd4f13cea2ec20eca500512e94c017a34eb91e698d
title: Unlisted Option for iOS App Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_distribution_delegated_unlisted.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_distribution_delegated_unlisted.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbe9db9a5227b23701d8ecb0c2365b7fec3ff6cc19fad8fd63c5fceefbecadf4
description: Learn about unlisted app distribution, an alternative to the traditional public and private app distribution options. Unlisted app distribution is sometimes appropriate for apps that were rejected from App Store public distribution.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Unlisted Option for iOS App Distribution

Learn about unlisted app distribution, an alternative to the traditional public and private app distribution options. Unlisted app distribution is sometimes appropriate for apps that were rejected from App Store public distribution.

Apple provides an unlisted app distribution option for app developers to distribute apps through the App Store that aren’t suitable for broad public consumption. With unlisted app distribution, you distribute your app to an audience of your choosing through a direct URL link. Your unlisted app isn’t searchable in the App Store, nor is it visible in any App Store categories or listings. Keep in mind that anyone with the download link can download your app. Consider this information carefully if it’s important that your app is available only to members of your organization.

If Apple rejected your organization’s public iOS app because of section 3.2 of [Apple’s Review Guidelines](https://developer.apple.com/app-store/review/guidelines/#business), the unlisted app distribution option is worth considering. You provide your full-featured application to your target iOS users, without worrying about making your app relevant to the broader public or needing additional expertise in managing a private distribution. 

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note The unlisted option can’t be selected as your distribution type in the Mobile Publisher project setup. Apple only provides public and private options for initial app submissions, and the Mobile Publisher UI reflects these two options.

## Unlisted vs. Private Distribution

In this section, we list some advantages of the unlisted distribution option compared to private distribution.

- Less overhead: Private distribution requires an Apple Business Manager (ABM) ID for every country that you want to privately distribute your app in. Unlisted distribution has no such requirement.
- Simple to change from public to unlisted: When you have an approved private app on the App Store, it’s difficult to convert it back to public or unlisted distribution. Switching from a public distribution to unlisted is simpler.
- Ease of use: Private distribution requires use of ABM, setting up MDM policies, and managed Apple IDs. Unlisted apps are accessed through a simple and shareable link, and your users can easily download your app onto their iOS device.

## Distribute My App as Unlisted

To distribute your app as unlisted, complete your app testing and handle any outstanding rejections raised by the Apple reviewer.

After Apple rejects the final app submission for 3.2 guidelines, and Mobile Publisher confirms that it’s OK to submit the request for unlisted, you can [submit a request to Apple](https://developer.apple.com/contact/request/unlisted-app/) to submit your app as unlisted (Apple Developer sign-in required).

For more information about Apple’s distribution options, including the unlisted option, refer to this [Explore unlisted app distribution](https://developer.apple.com/videos/play/tech-talks/10892/) video.

#### See Also

- [Unlisted App Distribution (Apple)](https://developer.apple.com/support/unlisted-app-distribution)