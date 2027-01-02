---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dff8792bec7831ca021d56f48c4dbd895e848596fbc93688d4142bd0fbeb168f
title: Testing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.3/testing.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e04bb093a7e6608e8a28402b071361046145b3aa01c3b8426dcbfedb138c307
products:
  - Salesforce Personalization
---
# Testing

This article takes you through the following.

- Verifying events and actions your app sends to Marketing Cloud Personalization.
- Testing mobile data campaigns
- Troubleshooting campaigns
- Testing campaign URLs on your mobile device

## Verifying Events and Actions

The Event Stream on the Personalization UI enables you to verify the events and actions your app sends to Personalization.

To check the incoming event stream, do the following.

1. Log in to the Personalization UI and select the **Dataset**.
2. From the left-hand menu, click **Reports** > **Event Stream**.
3. Set the **Event Type** filter to **Mobile** and look for actions sent by the app.

**note:** If you followed the steps in the [Tracking](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/tracking.md) guide and are still not seeing any mobile events appear in the specified dataset, get assistance by logging a support ticket.

## Testing Campaigns

You're ready to test your mobile campaigns once you've completed the following, as described in the [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/mobile-data-campaigns.md) and [Tracking](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/tracking.md) guides.

- Created a mobile data campaign for your dataset/app in the Personalization UI.
- Implemented an [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGCampaignHandler.md) for the campaign's target.
- Tracked actions/events from the same [`[UIViewController(Evergage) evergageScreen]`](api-reference/UIViewController-Evergage.md#evergagescreen) as the [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGCampaignHandler.md).

To test your campaign, put a breakpoint in your campaign handler, and navigate to the screen with that campaign handler and action/event.

When testing your mobile campaigns, consider the following.

- If you are testing or integrating on a non-production dataset, consider setting the campaign to `Published`. As long as the rules are easy to fulfill, you can use the app as a user would.
- If you are on a production dataset, you should set the campaign to `Testing` and enter test URLs in the mobile browser on the device. For more information on test URLs, see [Test URLs on Device](#test-urls-on-device).

To test your mobile campaign, put a breakpoint in your campaign handler and navigate to the screen with that campaign handler and action/event.

## Campaign Troubleshooting

If your campaign handler is not getting called, there are a few things to troubleshoot:

- The campaign should typically include at least one rule, typically action-based (see [`[EVGContext trackAction:]`](api-reference/EVGContext.md#trackaction:)) or item-based (see [`[EVGContext viewItem:]`](api-reference/EVGContext.md#viewitem:)). Ensure the context is tracking an action or interaction that fulfills the rule.
- On the same context ([`[UIViewController(Evergage) evergageScreen]`](api-reference/UIViewController-Evergage.md#evergagescreen) or less commonly [`[Evergage globalContext]`](api-reference/Evergage.md#globalcontext)), before tracking the action/interaction, ensure [`[EVGContext setCampaignHandler:forTarget:]`](api-reference/EVGContext.md#setcampaignhandler:fortarget:) is called.
- Make sure the target defined in the mobile data campaign in the Personalization UI corresponds to the target used in [`[EVGContext setCampaignHandler:forTarget:]`](api-reference/EVGContext.md#setcampaignhandler:fortarget:). It is case-sensitive.
- Ensure any campaign rules are reasonable and being fulfilled.
- If the campaign is unpublished, use [Test URLs](#test-urls-on-device) in the mobile browser on the device.
- Ensure the campaign's key/value pairs have valid formats, and provide fallback or default values as desired. If a value cannot be determined, the campaign will not be sent. If using a recipe for recommendations, test that the recipe is providing results.
- Consider temporarily using simpler or static key/value pairs.
- Consider temporarily removing or loosening campaign rules.

Also worth checking:

- You may want the campaign control percentage to be 0% while testing. The default is 10%.
- Make sure the key(s) defined in the campaign match the key(s) the campaign handler expects.

**note:** If you've followed these steps and are still having issues with your campaign, please log a support ticket.

## Test URLs on Device

To easily manage test campaigns from the device without any additional code, you can open campaign-related URLs in the mobile browser. For this to work, your app must satisfy the following conditions.

- You must configure your app to use the app's Personalization URL scheme.
- Define a `UIApplicationDelegate` open-URL method that Personalization can also listen to. For more information, see [`[Evergage(Swizzling) handleOpenURL:]`](api-reference/Evergage-Swizzling.md#handleopenurl:).

Test URLs can enable all test campaigns, a specific experience, or disable testing. For information on test URL formats, see [`[Evergage(Swizzling) handleOpenURL:]`](api-reference/Evergage-Swizzling.md#handleopenurl:).

To start testing, once the Personalization-integrated app is on the device, open Safari on a mobile device and enter a test URL. The app should launch and you should see a confirmation message appear.

You can also find generated test URLs in the Personalization UI. Under **Campaigns**, select the mobile campaign you want to test. These URLs are:

- Based on the app's Personalization AppID. On opening these URLs they will redirect to URLs based on the app's Personalization URL Scheme, as defined in [`[Evergage(Swizzling) handleOpenURL:]`](api-reference/Evergage-Swizzling.md#handleopenurl:).
- Generated using the Personalization AppID of the first app used in a Campaign Source Rule or the AppID of the first enabled app found.

### Register Personalization URL Scheme

To register the Personalization URL scheme, do the following.

1. Under the **Info** tab, add a **URL Type** in your app target.
2. Under **URL Schemes**, enter the URL scheme from the Personalization UI. (Select **Dataset**, navigate from the left-hand menu **Mobile** > (this app), scroll down to see the app's URL Scheme (format "evgxxxxx"))
3. Under **Identifier**, enter `BundleID.evgscheme`, where `BundleID` is the app's Bundle ID,
   as found in Personalization UI. (Select **Dataset**, **Mobile** > this app) and in
   Xcode app Target: (**General** > **Bundle Identifier**). For example, if the app's Bundle ID
   is `com.company.app`, then the Identifier should be `com.company.app.evgscheme`.
