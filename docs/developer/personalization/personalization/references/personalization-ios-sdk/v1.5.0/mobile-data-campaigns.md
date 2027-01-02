---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b9f772341b2262430dad4693a301432c438c2c363f9075d47fc7a0fbd013b31
title: Mobile Data Campaigns
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.0/mobile-data-campaigns.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/mobile-data-campaigns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79a82dcb7fe8e017892d332c15d418c51b753bf6f06258cc655d9279f086e90d
products:
  - Salesforce Personalization
---
# Mobile Data Campaigns

Mobile Data Campaigns are custom campaigns that allow the app developer to define the campaign’s data structure and rendering within the app. After the app has defined campaign handlers, you can flexibly trigger them using Mobile Data Campaign(s), including rendering dynamic content such as product recommendations.

## Creating a Mobile Data Campaign

To create a Mobile Data Campaign, do the following.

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

## Handle Campaign Content in the Campaign Handler

In the [`[UIViewController -viewWillAppear:]`](/docs/marketing/personalization/references/personalization-ios-sdk/UIViewController-Evergage.html#evergagescreen) method, define an [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGCampaignHandler.md) to validate and process the campaign data and call [`[EVGContext setCampaignHandler:forTarget:]`](api-reference/EVGContext.md#setcampaignhandler:fortarget:) to register the handler for the campaign target. For example code, see [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGCampaignHandler.md).

### Register Campaign Handlers After Server Configuration Loads

When the app calls `start`, the SDK loads server configuration asynchronously. During this time, events are queued and sent after configuration loads. Register campaign handlers before queued events are evaluated, so campaign responses can be handled correctly.

The [`isServerConfigLoaded`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/Evergage.md#isserverconfigloaded) indicates whether the SDK has loaded its server configuration. Use `EVGNotificationServerConfigLoaded` to be notified when the configuration is loaded. Use the recommended check-and-observe pattern on the main thread:

1. Check [`isServerConfigLoaded`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/Evergage.md#isserverconfigloaded).
2. If it is `YES`, register the campaign handler immediately.
3. If it is `NO`, observe `EVGNotificationServerConfigLoaded` and defer registration until the notification is received.

The following examples demonstrate this pattern.

````objectivec

```c
  - (void)viewWillAppear:(BOOL)animated {
      [super viewWillAppear:animated];
      Evergage *evergage = [Evergage sharedInstance];
      if (evergage.isServerConfigLoaded) {
          [self registerCampaignHandler];
      } else {
          [[NSNotificationCenter defaultCenter] removeObserver:self
                                                          name:EVGNotificationServerConfigLoaded
                                                        object:evergage];
          [[NSNotificationCenter defaultCenter] addObserver:self
                                                   selector:@selector(evergageServerConfigLoaded:)
                                                       name:EVGNotificationServerConfigLoaded
                                                     object:evergage];
      }
  }

  - (void)viewWillDisappear:(BOOL)animated {
      [super viewWillDisappear:animated];
      [[NSNotificationCenter defaultCenter] removeObserver:self
                                                      name:EVGNotificationServerConfigLoaded
                                                    object:[Evergage sharedInstance]];
  }

  - (void)evergageServerConfigLoaded:(NSNotification *)notification {
      [[NSNotificationCenter defaultCenter] removeObserver:self
                                                      name:EVGNotificationServerConfigLoaded
                                                    object:notification.object];
      if (!self.isViewLoaded || !self.view.window) return;
      [self registerCampaignHandler];
  }
 ```
````

````swift

```swift
override func viewWillAppear(_ animated: Bool) {
    super.viewWillAppear(animated)
    let evergage = Evergage.sharedInstance()
    if evergage.isServerConfigLoaded {
        registerCampaignHandler()
    } else {
        NotificationCenter.default.removeObserver(self,
            name: NSNotification.Name(EVGNotificationServerConfigLoaded),
            object: evergage)
        NotificationCenter.default.addObserver(self,
            selector: #selector(evergageServerConfigLoaded(_:)),
            name: NSNotification.Name(EVGNotificationServerConfigLoaded),
            object: evergage)
    }
}

override func viewWillDisappear(_ animated: Bool) {
    super.viewWillDisappear(animated)
    NotificationCenter.default.removeObserver(self,
        name: NSNotification.Name(EVGNotificationServerConfigLoaded),
        object: Evergage.sharedInstance())
}

@objc func evergageServerConfigLoaded(_ notification: Notification) {
    NotificationCenter.default.removeObserver(self,
        name: NSNotification.Name(EVGNotificationServerConfigLoaded),
        object: notification.object)
    guard isViewLoaded, view.window != nil else { return }
    registerCampaignHandler()
}
````

````
The `isServerConfigLoaded` check handles the common case where the SDK loads its configuration before the view appears. The `EVGNotificationServerConfigLoaded` notification observer handles the case where the view appears before the configuration is loaded.
To avoid duplicate registrations when `viewWillAppear:` is called multiple times, remove the observer before adding the observer. To clean up the observer if the view disappears before the configuration loads, remove the observer in `viewWillDisappear:`

## Send Events/Actions

Personalization delivers campaigns in response to events/actions. Therefore, track the screen and any relevant actions and item interactions. For more information on tracking, see [Tracking](tracking.md). The campaign's action rule (recommended above) will be one of these actions.

## Track Clickthroughs and Dismissals

You can also track clickthroughs and dismissal actions on campaigns that can be clicked or dismissed. To enable clickthrough and dismissal tracking, provide the [`EVGCampaign`](api-reference/EVGCampaign.md) from the campaign handler to the appropriate method when the user clicks or dismisses the message.

The following examples demonstrate how you can set up clickthrough tracking.

- Objective C

  ```c
  - (IBAction)messageClick:(UIButton *)sender {
          [self.evergageScreen trackClickthrough:self.activeCampaign];
          // other code ...
      }
````

- Swift

  ```swift
  @IBAction func messageClick(sender: UIButton) {
      evergageScreen?.trackClickthrough(activeCampaign);
      // other code ...
  ```

## Responsibilities of the Campaign Handler

Personalization calls the campaign handler every time the app sends an event that triggers a campaign in response. Therefore, it’s up to you as a developer to determine what to do with the event data. If the app is already displaying a campaign, you could redisplay the campaign with the new data or do nothing in response. If the campaign is already dismissed, you could redisplay it and track an impression or, again, do nothing.

The handler may receive a campaign equivalent to the last one, in which case you would likely want to redisplay the campaign. You can compare campaigns by using the [`[EVGCampaign isEqual:]`](api-reference/EVGCampaign.md#isequal:) method. For example code that uses this method, see the code example in the [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGCampaignHandler.md) documentation.

Personalization can call the campaign handler multiple times. For instance, Personalization may call the campaign handler again to pass in a new featured product through a campaign. As a developer, do you want the campaign to display the existing featured product or replace it with the new one? The behavior is for you to decide; Personalization is responsible for providing the app's campaign content and leaves the decisioning on handling new content to you.

## Next

- For information on testing your campaigns, see the [Testing Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.md).
- To work with push notifications, see the [Push Notifications Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/push-notifications.md).
