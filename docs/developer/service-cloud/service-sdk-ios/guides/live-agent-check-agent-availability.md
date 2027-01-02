---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d13a03f46f6bae556e435571bba83733e16f85f09508b5eb65c7e38ea468a13
title: Check Agent Availability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/live-agent-check-agent-availability.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/live-agent-check-agent-availability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dec1e982c87c7c6702659415f026fae135028ec0013404f23be2abb428baaafd
products:
  - Service Cloud
---

# Check Agent Availability

Before starting a session, you can check the availability of your chat agents and then provide your users with more accurate expectations.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

**note:** If you use the [Permitted Domains setting in your Chat deployment](https://help.salesforce.com/articleView?id=live_agent_deployment_settings.htm&type=0), you’ll get unreliable information from the chat availability check in the SDK. For instance, the agent availability status may always return `false`. If you want to use Permitted Domains for your web chat deployment, we strongly advise that you create a separate deployment for the Service SDK.

To check whether agents are available, call the [`determineAvailabilityWithConfiguration`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSChat.html#/c:objc(cs)SCSChat(im)determineAvailabilityWithConfiguration:completion:>) method on the [`chatCore`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html#/c:objc(cs)SCServiceCloud(py)chatCore>) property, similar to how you [start a chat session](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/live-agent-basic-setup.md).

In Swift:

```java
let config = SCSChatConfiguration(liveAgentPod: "YOUR-POD-NAME",
                                  orgId: "YOUR-ORG-ID",
                                  deploymentId: "YOUR-DEPLOYMENT-ID",
                                  buttonId: "YOUR-BUTTON-ID")

ServiceCloud.shared().chatCore.determineAvailability(with: config,
                           completion: { (error: Error?,
                                          available: Bool,
                                          estimatedWaitTime: TimeInterval) in

  if (error != nil) {
    // TO DO: Handle error
  }
  else if (available) {
    // TO DO: Enable chat button...

    // Optionally, use the estimatedWaitTime to
    // show an estimated wait time until an agent
    // is available. This value is only valid if
    // SCSChatConfiguration.queueStyle is set to
    // EstimatedWaitTime. Estimate is returned
    // in seconds.
  }
  else {
    // TO DO: Disable button or warn user that no agents are available
  }

})
```

In Objective-C:

```java
SCSChatConfiguration *config =
  [[SCSChatConfiguration alloc] initWithLiveAgentPod:@"YOUR-POD-NAME"
                                               orgId:@"YOUR-ORG-ID"
                                        deploymentId:@"YOUR-DEPLOYMENT-ID"
                                            buttonId:@"YOUR-BUTTON-ID"];

[[SCServiceCloud sharedInstance].chatCore
                 determineAvailabilityWithConfiguration:config
                     completion:^(NSError *error, BOOL available,
                                  NSTimeInterval estimatedWaitTime) {

  if (error != nil) {
    // TO DO: Handle error
  }
  else if (available) {
    // TO DO: Enable chat button...

    // Optionally, use the estimatedWaitTime to
    // show an estimated wait time until an agent
    // is available. This value is only valid if
    // SCSChatConfiguration.queueStyle is set to
    // EstimatedWaitTime. Estimate is returned
    // in seconds.
  }
  else {
    // TO DO: Disable button or warn user that no agents are available
  }

});
```

To understand the algorithm used for the estimated wait time, see the estimated wait time documentation in the [Chat REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.live_agent_rest.meta/live_agent_rest/live_agent_rest_estimated_wait_time.htm).
