---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85ac0567cf85cce690bed7b6418ef36ddf4f488c91ad8d6c6174fafb4b8b854a
title: Testing Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.2/testing.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09b6edc4f494815e3ffc4c81a858e12a9436d630ad6b159121c623a9ba8de99a
products:
  - Salesforce Personalization
---
# Testing Guide

This article takes you through the following.

- Verifying events and actions your app sends to Marketing Cloud Personalization
- Testing mobile data campaigns
- Troubleshooting campaigns
- Testing campaign URLs on your mobile device

## Verifying Events and Actions

The Event Stream on the Personalization UI enables you to verify the events and actions your app sends to Personalization.

To check the incoming event stream, do the following.

1. Log in to the Personalization UI and select the **Dataset**.
2. From the left-hand menu, click **Reports** > **Event Stream**.
3. Set the **Event Type** filter to **Mobile** and look for actions sent by the app.

**note:** If you followed the steps in the [Tracking](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tracking.md) guide and are still not seeing any mobile events appear in the specified dataset, get assistance by logging a support ticket.

## Testing Campaigns

You're ready to test your mobile campaigns once you've completed the following, as described in the [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/mobile-data-campaigns.md) and [Tracking](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tracking.md) guides.

- Created a mobile data campaign for your dataset/app in the Personalization UI.
- Implemented a [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/campaignhandler.md) for the campaign's target
- Tracked actions/events from the same [`Screen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/screen.md) as the `CampaignHandler`

Put a breakpoint in your campaign handler, and navigate to the screen with that campaign handler and action/event.

- If testing or integrating on a non-production dataset, consider setting the campaign state to `Published`. As long as the rules are easy to fulfill, you can use the app as the user would.
- If you are on a production dataset, you should set the campaign state to `Testing` and enter test URLs in the mobile browser on the device. For more information, see [Test URLs on Device](#test-url-formats).

### Campaign Troubleshooting

If your campaign handler is not getting called, there are a few things to troubleshoot:

- Ensure the screen/context sends the actions/events (use [`getScreenForActivity`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage-activity.md#getscreenforactivity), not [`getGlobalContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#getglobalcontext)). Additionally, if the campaign has an action rule, ensure the action being sent matches the rule.
- Ensure the target defined in the mobile data campaign in the Personalization web UI corresponds to the target used in [`setCampaignHandler(CampaignHandler handler, String target)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#setcampaignhandler). It is case-sensitive.
- Ensure any campaign rules are reasonable and are being fulfilled.
- If the campaign is unpublished, use the [Test URLs](#test-url-formats) in the mobile browser on the device.
- Ensure the campaign's key/value pairs have valid formats and provide fallback or default values as desired or supported. Personalization will only send the campaign if a value is determined and found.
- If using a recipe for recommendations, test that the recipe is providing results.
- Consider temporarily using more straightforward key/value pairs.
- Consider temporarily removing or loosening campaign rules.

Also worth checking:

- You may want the campaign control percentage to be 0% while testing. The default is 10%.
- Ensure the key(s) defined in the campaign match the key(s) the campaign handler expects.

**note:** If you followed the steps and are still having issues with your campaign, get assistance by logging a support ticket.

## Test URLs on Device

To easily manage test campaigns from the device without any additional code, you can open campaign-related URLs in the mobile browser. For this to work, you app must be configured to use its Personalization-generated URL Scheme. For more information, see [`EvergageActivity`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage-activity.md).

Test URLs can enable all test campaigns, a specific experience, or disable testing. For information on test URL formats, see [Test URLs on Device](#test-url-formats).

To start testing, once the Personalization-integrated app is on the device, open the default web browser on the mobile device and enter a test URL. The browser will attempt to redirect to the app's Personalization URL scheme. On some devices, you may need to manually click the HTML link that appears. Once the test URL is fully processed, you should see a confirmation message.

You can also find generated test URLs in the Personalization UI. Under **Campaigns**, select the mobile campaign you want to test. These URLs are generated using the Personalization AppID of the first app used in a Campaign Source Rule, or the AppID of the first enabled app found.

## Test URL Formats

These are the URL formats to type into the mobile browser on the device. Android typically requires a redirect or link-tap from the mobile browser to actually trigger an intent-filter. These URLs are based off the app's Personalization AppID, but will attempt to redirect and display a tappable link to the format based off the Personalization URL Scheme (as defined in [`processIntent`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#processintent)).

| Purpose                    | URL Format                                          | Description                                                                                                                                                                                                                       |
| -------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Test all campaigns         | `https://mobile.evergage.com/t?a=<AppID>&t=all`     | In addition to default behavior of showing mobile campaigns in `Published` state, also show mobile campaigns that are in `Test` state. All campaign rules will still be active.                                                   |
| Test a specific experience | `https://mobile.evergage.com/t?a=<AppID>&t=<ExpID>` | In addition to default behavior of showing mobile campaigns in `Published` state, also show the particular experience of a mobile campaign, regardless of that campaign's state and rules that normally determine when its shown. |
| Stop testing               | `https://mobile.evergage.com/t?a=<AppID>&t=none`    | Return to the default behavior of showing mobile campaigns in `Published` state only.                                                                                                                                             |

For the URL formats listed in the preceding table:

- `<AppID>` is the Personalization-generated App ID for the app, which is located in the Personalization UI: Select **Dataset**, then **Settings** > **Sources** > **Apps** > **(your app)**.
- `<ExpID>` is the ID of a specific campaign experience, which can be found in the Personalization UI: Select **Dataset**, then **Campaigns** > **Campaign Summary** of the campaign the experience is in.
- The URLs require two parameters: `a`, the app ID, and `t`, the campaigns or experience to test.
- These URLs do not aggregate or combine. The most recent one determines the behavior.
- Testing lasts for 30 minutes, or until app termination or another test URL is entered.
