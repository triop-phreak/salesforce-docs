---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf052f12521b4f6c3ff01c73c76f7d532be3d59cce498193cdd1f50c2e9cc82e
title: Mobile Data Campaigns
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.1/mobile-data-campaigns.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/mobile-data-campaigns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c11cf5c181381d129311379a5288844f7c9fd1467941b893baad4ab4c39156a1
products:
  - Salesforce Personalization
---
# Mobile Data Campaigns

Mobile Data Campaigns are custom campaigns that allow the app developer to define the campaign’s data structure and rendering within the app. Once the app has defined campaign handlers, you can flexibly trigger them using Mobile Data Campaign(s), including rendering dynamic content such as product recommendations.

## Creating a Mobile Data Campaign

1. Log in to the Personalization UI and select the **Dataset**.
2. From the left-hand menu, click **Mobile** > **Mobile Data Campaigns**, and then click **New Campaign** > **Mobile Data**.
3. Name the campaign.
4. In the **Target** field, enter the [`[EVGCampaign target]`](api-reference/EVGCampaign.md#target) for the campaign. The campaign target is an app-defined string that uniquely identifies the payload data schema - what the data represents and its purpose. For our example, the campaign target is `Featured Product`.
5. Click **Add New** to create a key-value pair that will contain the data sent to the mobile app. The code example from [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGCampaignHandler.md) uses a static key-value pair `"featuredProductName":"cameras"`.
6. Add rules that define campaign eligibility by clicking **Setup** > **Campaign Settings**.

   - **Required**: Configure one or more Action rules for the entire campaign by navigating to **Campaign Wide Rules** > **Target Pages** > **New Rule**, and then selecting **Action** from the **Select Rule Type** dropdown menu. Alternatively, you can set up Action rules for all experiences by navigating to **Experiences** > **Edit Mobile Message Settings** > **Target Pages** > **New Rule**, and then selecting **Action** from the **Select Rule Type** dropdown menu.

     **important:** To prevent campaigns from being eligible for every event, you must scope campaigns to one or more specific actions, typically matching a screen action. Doing so reduces bandwidth usage and latency, and ensures that only relevant campaigns are returned. For more information, see the [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/tracking.md).

   - **Recommended**: Configure Source rules matching one or more specific native mobile apps by navigating to **Campaign Wide Rules** > **Target Users** > **New Rule**, and then selecting **Source** from the **Select Rule Type** dropdown menu. Doing so ensures that campaigns are only returned for relevant apps, thereby reducing bandwidth usage and latency.

7. Set the campaign to the **Testing** or **Published** (for non-production datasets) state to allow users to see it. When unpublished, you can view the campaign by entering test URLs in the Safari app on the device. For more information, see the [Testing Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.md#test-urls-on-device) and [`[Evergage(Swizzling) handleOpenURL:]`](api-reference/Evergage-Swizzling.md#handleopenurl:).

8. Set the campaign to the **Testing** or **Published** (for non-production datasets) state to allow users to see it. When unpublished, you can view the campaign by entering test URLs in the Safari app on the device. For more information, see the [Testing Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.md#test-urls-on-device) and [`[Evergage(Swizzling) handleOpenURL:]`](api-reference/Evergage-Swizzling.md#handleopenurl:).

## Handle Campaign Content in the Campaign Handler

In the [`[UIViewController -viewWillAppear:]`](api-reference/UIViewController-Evergage.md#viewwillappear:) method, define an [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGCampaignHandler.md) to validate and process the campaign data and call [`[EVGContext setCampaignHandler:forTarget:]`](api-reference/EVGContext.md#setcampaignhandler:fortarget:) to register the handler for the campaign target. For example code, see [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGCampaignHandler.md).

## Send Events/Actions

Personalization delivers campaigns in response to events/actions. Therefore, track the screen and any relevant actions and item interactions. For more information on tracking, see [Tracking](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/tracking.md). The campaign's action rule (recommended above) will be one of these actions.

## Track Clickthroughs and Dismissals

You can also track clickthroughs and dismissal actions on campaigns that can be clicked or dismissed. To enable clickthrough and dismissal tracking, provide the [`EVGCampaign`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGCampaign.md) from the campaign handler to the appropriate method when the user clicks or dismisses the message.

The following examples demonstrate how you can set up clickthrough tracking.

- Objective C

  ```c
  - (IBAction)messageClick:(UIButton *)sender {
          [self.evergageScreen trackClickthrough:self.activeCampaign];
          // other code ...
      }
  ```

- Swift

  ```swift
  @IBAction func messageClick(sender: UIButton) {
      evergageScreen?.trackClickthrough(activeCampaign);
      // other code ...
  ```

## Responsibilities of the Campaign Handler

Personalization calls the campaign handler every time the app sends an event that triggers a campaign in response. Therefore, it is up to you as a developer to determine what to do with the event data. If the app is already displaying a campaign, you could redisplay the campaign with the new data or do nothing in response. If the campaign is already dismissed, you could redisplay it and track an impression or, again, do nothing.

The handler may receive a campaign equivalent to the last one, in which case you would likely want to redisplay the campaign. You can compare campaigns by using the [`[EVGCampaign isEqual:]`](api-reference/EVGCampaign.md#isequal:) method. For example code that uses this method, see the code example in the [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGCampaignHandler.md) documentation.

Personalization can call the campaign handler multiple times. For instance, Personalization may call the campaign handler again to pass in a new featured product through a campaign. As a developer, do you want the campaign to display the existing featured product or replace it with the new one? The behavior is for you to decide; Personalization is responsible for providing the app's campaign content and leaves the decisioning on handling new content to you.

## Next

- For information on testing your campaigns, see the [Testing Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.md).
- To work with push notifications, see the [Push Notifications Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/push-notifications.md).
