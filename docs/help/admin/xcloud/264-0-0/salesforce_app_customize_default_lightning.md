---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 425bf98900221ceac74fef549590764bec21efa6f502c1db290e80f3fb85fc3f
title: Lightning Apps by Default
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_customize_default_lightning.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_customize_default_lightning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cb9d4f426178fb8334ba359aadd598af1b317028ac3e88fc4393f56eb8b16dc
description: Starting in Winter ‘22, the Salesforce mobile app defaults to a phone-activated Lightning app if it’s available to the user. Previously, all users had Mobile Only app navigation, but they could switch to a different Lightning app by using the App Launcher from the Menu tab. The Salesforce mobile app now selects the first available Lightning app by default—instead of Mobile Only—resulting in a change in the navigation bar at the bottom of the page. Users who don't have access to any phone-activated Lightnings apps default to Mobile Only.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Lightning Apps by Default

Starting in Winter ‘22, the Salesforce mobile app defaults to a phone-activated Lightning app if it’s available to the user. Previously, all users had Mobile Only app navigation, but they could switch to a different Lightning app by using the App Launcher from the Menu tab. The Salesforce mobile app now selects the first available Lightning app by default—instead of Mobile Only—resulting in a change in the navigation bar at the bottom of the page. Users who don't have access to any phone-activated Lightnings apps default to Mobile Only.

![App Launcher with Lightning apps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/salesforce_app_lightning_3.png)

This default navigation change shows users a tooltip at the bottom of the app.

![Navigation Update! tooltip.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/salesforce_app_lightning_2.png)

## Why is the Salesforce mobile app changing its default navigation?

Salesforce created Mobile Only as a temporary technology to help upgrade organizations from the classic Salesforce1 app experience to the new Lightning-enabled mobile app experiences. Because Salesforce innovation is devoted to Lightning, this bridging technology has been deprecated in favor of using a Lightning app that’s created by your organization. New features such as [Dynamic Interactions](https://admin.salesforce.com/blog/2021/introducing-dynamic-interactions-the-latest-low-code-innovation-for-salesforce-platform) require a Lightning app on mobile to function correctly.

## What do I use instead of Mobile Only?

You can use Lightning apps. If you already enabled Lightning apps for Mobile, you can see that they’re automatically selected instead of defaulting to Mobile Only.

You can verify that Lightning apps are selected by navigating to the Menu tab in the app and tapping **App Launcher**. If there are Lightning apps other than Mobile Only, the default is to the first app on the list.

## I’m already using Lightning apps on desktop. Do I have to do anything?

Make sure that your Lightning apps are enabled for the phone form factor. Your users then have consistent navigation on all their devices, and there’s no maintenance for the phone form factor.

## How can I enable Lightning apps for Mobile?

It’s easiest to enable all your existing Lightning apps at the same time. From Setup, in the Quick Find box, enter New Salesforce, select **New Salesforce Mobile App Quickstart**, and click **Launch the Tool**.

![Enable Lightning apps for Mobile in the Enable Your Customizations for Mobile menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/salesforce_app_lightning_5.png)

Or you can enable Lightning apps one at a time in App Manager. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**. Click the arrow next to the Lightning app that you want to enable for your phone, and then select **Edit**. Go to App Options and from Supported Form Factors, select **Desktop and Phone**.

![Enable desktop and phone factor forms in the Lighting App Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/salesforce_app_lightning_6.png)

## Additional Resources

[Set Up Lightning Experience on Mobile](https://admin.salesforce.com/blog/2019/set-up-lightning-experience-on-mobile)