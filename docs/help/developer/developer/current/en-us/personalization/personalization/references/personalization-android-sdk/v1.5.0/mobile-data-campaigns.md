---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 106ce1703e7fa2239c72fed37d868663e39fe8c9b409ed07adad9627b74d280f
title: Mobile Data Campaigns
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.0/mobile-data-campaigns.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/mobile-data-campaigns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 122b14c201b017a3894ffeeff14c5d423c1f422ba81d638b14874d8202eb13c6
products:
  - Salesforce Personalization
---
# Mobile Data Campaigns

Mobile Data Campaigns are custom campaigns that allow the app developer to define the campaign’s data structure and rendering within the app. Once the app has defined campaign handlers, you can flexibly trigger them using Mobile Data Campaign(s), including rendering dynamic content such as product recommendations.

## Creating a Mobile Data Campaign

To create a Mobile Data Campaign, do the following.

1. Log in to the Personalization UI and select the **Dataset**.
2. From the left-hand menu, click **Mobile** > **Mobile Data Campaigns**, and then click **New Campaign** > **Mobile Data**.
3. Name the campaign.
4. Enter the target for the campaign. The campaign target is an app-defined string that uniquely identifies the payload data schema - what the data represents and its purpose. For our example, the campaign target is `Featured Product`.
5. Click **Add New** to create a key-value pair that will contain the data sent to the mobile app. The code example from [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/campaignhandler.md) uses a static key-value pair `"featuredProductName":"cameras"`.
6. Add rules that define campaign eligibility by clicking **Setup** > **Campaign Settings**.
   - **Required**: Configure one or more Action rules for the entire campaign by navigating to **Campaign Wide Rules** > **Target Pages** > **New Rule**, and then selecting **Action** from the **Select Rule Type** dropdown menu. Alternatively, you can set up Action rules for all experiences by navigating to **Experiences** > **Edit Mobile Message Settings** > **Target Pages** > **New Rule**, and then selecting **Action** from the **Select Rule Type** dropdown menu.
     **important:** To prevent campaigns from being eligible for every event, you must scope campaigns to one or more specific actions, typically matching a screen action. Doing so reduces bandwidth usage and latency, and ensures that only relevant campaigns are returned.
   - **Recommended**: Configure Source rules matching one or more specific native mobile apps by navigating to **Campaign Wide Rules** > **Target Users** > **New Rule**, and then selecting **Source** from the **Select Rule Type** dropdown menu. Doing so ensures that campaigns are only returned for relevant apps, thereby reducing bandwidth usage and latency. For more information, see the [Tracking](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tracking.md) guide.
7. Set the campaign to the **Testing** or **Published** (for non-production datasets) state to allow users to see it. When unpublished, you can view the campaign by entering test URLs in the mobile browser on the device. For more information, see the [Testing Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/testing.md#test-urls-on-device) and the [`EvergageActivity`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage-activity.md) class documentation.

## Handle Campaign Content in the Campaign Handler

In the Activity's `onStart()` method, define a `CampaignHandler`, overriding the `handleCampaign(campaign)` method to validate and process the campaign data. Call [`setCampaignHandler(handler, target)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#setcampaignhandler) to register the handler for the campaign target. For example code, see [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/campaignhandler.md).

## Register Campaign Handlers After Server Configuration Loads

When the app calls `start`, the SDK loads server configuration asynchronously. During this time, events are queued and sent after configuration loads. Register campaign handlers before queued events are evaluated, so campaign responses can be handled correctly.

The [`isServerConfigLoaded`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#isserverconfigloaded) indicates whether the SDK has loaded its server configuration. Use [`OnServerConfigLoadedListener`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#onserverconfigloadedlistener) to be notified when the configuration is loaded. Use the recommended check-and-listen pattern on the main thread, for example in `onStart()`:

1. Check [`isServerConfigLoaded()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#isserverconfigloaded).
2. If it returns `true`, register the campaign handler immediately.
3. If it returns `false`, add an [`OnServerConfigLoadedListener`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#onserverconfigloadedlistener) and defer handler registration until the callback is made.

```java
private boolean serverConfigLoadedListenerRegistered = false;

    private final Evergage.OnServerConfigLoadedListener serverConfigLoadedListener = evergage -> {
        registerCampaignHandler();
    };

    @Override
    protected void onStart() {
        super.onStart();
        Evergage evergage = Evergage.getInstance();
        if (evergage.isServerConfigLoaded()) {
            registerCampaignHandler();
        } else {
            serverConfigLoadedListenerRegistered = true;
            evergage.addOnServerConfigLoadedListener(serverConfigLoadedListener);
        }
    }

    @Override
    protected void onStop() {
        super.onStop();
        if (serverConfigLoadedListenerRegistered) {
            serverConfigLoadedListenerRegistered = false;
            Evergage.getInstance().removeOnServerConfigLoadedListener(serverConfigLoadedListener);
        }
    }
```

The `isServerConfigLoaded()` check handles the common case where configuration has already loaded by the time the Activity starts. The listener handles the case where the Activity starts before configuration has loaded.

If configuration is already loaded when [`addOnServerConfigLoadedListener`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#addonserverconfigloadedlistener) is called, the listener is called immediately on the main thread.

 To clean up the listener if the activity stops before the configuration loads, remove the listener in `onStop()`.

## Send Events/Actions

Personalization delivers campaigns in response to events/actions. Therefore, track the screen and any relevant actions and item interactions. For more information on tracking, see the [Tracking](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tracking.md) guide. The campaign's action rule (recommended above) will be one of these actions.

## Track Clickthroughs and Dismissals

You can also track clickthroughs and dismissal actions on campaigns that can be clicked or dismissed. To enable clickthrough and dismissal tracking, provide the [`Campaign`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/campaign.md) from the campaign handler to the appropriate method when the user clicks or dismisses the message.

For instance, inside a button's `onClick` listener:

```java
button.setOnClickListener(new View.OnClickListener() {
  @Override
  public void onClick(View v) {
    Screen screen = Evergage.getInstance().getScreenForActivity(this);
    if (screen != null) {
      screen.trackClickthrough(activeCampaign);
      }
      // other code ...
      }
});
```

## Responsibilities of the Campaign Handler

Personalization calls the campaign handler every time the app sends an event that triggers a campaign in response. Therefore, it is up to you as a developer to determine what to do with the event data. If the app is already displaying a campaign, you could redisplay the campaign with the new data or do nothing in response. If the campaign is already dismissed, you could redisplay it and track an impression or, again, do nothing.

The handler may receive a campaign equivalent to the last one, in which case you would likely want to avoid redisplaying the campaign. You can compare campaigns by using the Campaign's [`equals`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/campaign.md#equals) method. For example code that uses this method, see the code example in the [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/campaignhandler.md) documentation.

Personalization can call the campaign handler multiple times. For instance, Personalization may call the campaign handler again to pass in a new featured product through a campaign. As a developer, do you want the campaign to display the existing featured product or replace it with the new one? The behavior is for you to decide; Personalization is responsible for providing the app's campaign content and leaves the decisioning on handling new content to you.

## Next

- For information on testing your campaigns, see the [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/testing.md) guide.
- To work with push notifications, see the [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/push-notifications.md) guide.
