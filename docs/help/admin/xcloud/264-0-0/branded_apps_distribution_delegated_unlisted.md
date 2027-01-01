---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e65abe115c8ae2caf04f93e489aafec703f2d8ae53fc8644dae8295690784dfd
title: Unlisted Option for iOS App Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_distribution_delegated_unlisted.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_delegated_unlisted.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ee3879a2e2814cf48dae425172d7d5d45c6f1fef491cdca471f7c67db9a575f
description: Learn about unlisted app distribution, an alternative to the traditional public and private app distribution options. Unlisted app distribution is sometimes appropriate for apps that were rejected from App Store public distribution.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Unlisted Option for iOS App Distribution

Learn about unlisted app distribution, an alternative to the traditional public and private app distribution options. Unlisted app distribution is sometimes appropriate for apps that were rejected from App Store public distribution.

Apple provides an unlisted app distribution option for app developers to distribute apps through the App Store that aren’t suitable for broad public consumption. With unlisted app distribution, you distribute your app to an audience of your choosing through a direct URL link. Your unlisted app isn’t searchable in the App Store, nor is it visible in any App Store categories or listings. Keep in mind that anyone with the download link can download your app. Consider this information carefully if it’s important that your app is available only to members of your organization.

If Apple rejected your organization’s public iOS app because of section 3.2 of [Apple’s Review Guidelines](https://developer.apple.com/app-store/review/guidelines/#business), the unlisted app distribution option is worth considering. You provide your full-featured application to your target iOS users, without worrying about making your app relevant to the broader public or needing additional expertise in managing a private distribution. 

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)

Note The unlisted option can’t be selected as your distribution type in the Mobile Publisher project setup. Apple only provides public and private options for initial app submissions, and the Mobile Publisher UI reflects these two options.

## Unlisted vs. Private Distribution

To learn more about the many differences between public and private distribution, see [App Distribution Type Considerations](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_considerations.htm&release=264.0.0&type=5 "Choose the right distribution type based on your use case and Apple and Google guidelines. As an app developer, Salesforce complies with Apple and Google distribution guidelines, and violating the guidelines can cause Apple or Google to reject your branded app."). In this section, we list some advantages of the unlisted distribution option compared to private distribution.

- Less overhead: Private distribution requires an Apple Business Manager (ABM) ID for every country that you want to privately distribute your app in. Unlisted distribution has no such requirement.
- Simple to change from public to unlisted: When you have an approved private app on the App Store, it’s difficult to convert it back to public or unlisted distribution. Switching from a public distribution to unlisted is simpler.
- Ease of use: Private distribution requires use of ABM, setting up MDM policies, and managed Apple IDs. Unlisted apps are accessed through a simple and shareable link, and your users can easily download your app onto their iOS device.

## Distribute My App as Unlisted

To distribute your app as unlisted, complete your app testing and handle any outstanding rejections raised by the Apple reviewer.

After Apple rejects the final app submission for 3.2 guidelines, and Mobile Publisher confirms that it’s OK to submit the request for unlisted, you can [submit a request to Apple](https://developer.apple.com/contact/request/unlisted-app/) to submit your app as unlisted (Apple Developer sign-in required).

For more information about Apple’s distribution options, including the unlisted option, refer to this [Explore unlisted app distribution](https://developer.apple.com/videos/play/tech-talks/10892/) video.

#### See Also

- [Unlisted App Distribution (Apple)](https://developer.apple.com/support/unlisted-app-distribution)