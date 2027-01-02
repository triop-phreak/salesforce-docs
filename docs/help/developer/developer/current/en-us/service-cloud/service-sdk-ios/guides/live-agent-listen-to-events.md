---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f0ef8e7918352e9689ce8fd55977d4b3325b9dcecba2fd81028c04baa0b3329
title: Listen for State Changes and Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/live-agent-listen-to-events.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/live-agent-listen-to-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a886ad3c46a14b7ff2fdc31c6da77650aaebcc0da01e5ad048c3adece820e604
products:
  - Service Cloud
---

# Listen for State Changes and Events

Implement `SCSChatSessionDelegate` to be notified about state changes made before, during, and after a chat session. This delegate also allows you to listen for error conditions so you can present alerts to the user when applicable.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

## Listening to State Changes

A chat session can be in one of the following states:

- Inactive

  - : No active session.

- Connecting

  - : A connection with chat servers is being established.

- Queued

  - : A connection has been established, and is now in the queue for next available agent.

- Connected

  - : Connected with an agent .

- Ending

  - : Session is cleaning up the connection at the end of a session.

These states are defined in [`SCSChatSessionState`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Enums/SCSChatSessionState.html).

Throughout a session, your application might want to know the current state. You can monitor state changes by implementing [`SCSChatSessionDelegate`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCSChatSessionDelegate.html). Use the [`add(delegate:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSChat.html#/c:objc(cs)SCSChat(im)addDelegate:>) method on [`SCSChat`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSChat.html) to register your delegate. Use the [`session(didTransitionFrom:to:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCSChatSessionDelegate.html#/c:objc(pl)SCSChatSessionDelegate(im)session:didTransitionFromState:toState:>) method to listen for state changes.

## Handling Session Termination and Error Conditions

The SDK doesn't present UI alerts for session termination or error conditions so you'll need to listen for these events and decide what to show your users. There are two [`SCSChatSessionDelegate`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCSChatSessionDelegate.html) methods for this purpose:

1.  To track session termination, use the [`session(didEnd:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCSChatSessionDelegate.html#/c:objc(pl)SCSChatSessionDelegate(im)session:didEnd:>) method. Inspect the reason (`SCSChatSessionEndEvent.type`) to determine why the session stopped. Use the [`SCSChatSession`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCSChatSession.html) object to get the session ID and other session information.
2.  You can track errors with the [`session(didError:fatal:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCSChatSessionDelegate.html#/c:objc(pl)SCSChatSessionDelegate(im)session:didError:fatal:>) method. Compare the error code to [`SCSChatErrorCode`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Enums/SCSChatErrorCode.html) to determine what kind of error occurred.

## Example

This sample code does the following:

- Implements the [`SCSChatSessionDelegate`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCSChatSessionDelegate.html) protocol.
- Implements the [`session(didTransitionFrom:to:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCSChatSessionDelegate.html#/c:objc(pl)SCSChatSessionDelegate(im)session:didTransitionFromState:toState:>) method to listen for state changes.
- Implements the [`session(didEnd:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCSChatSessionDelegate.html#/c:objc(pl)SCSChatSessionDelegate(im)session:didEnd:>) method and logs a few possible end reasons.
- Implements the [`session(didError:fatal:)`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Protocols/SCSChatSessionDelegate.html#/c:objc(pl)SCSChatSessionDelegate(im)session:didError:fatal:>) method to listen for errors.

```java
import UIKit
import ServiceCore
import ServiceChat

class MyChatSessionDelegateImplementation: NSObject, SCSChatSessionDelegate {

  // TO DO: Register this delegate using
  //        ServiceCloud.shared().chatCore.add(delegate: myDelegate)

  /**
   Delegate method to handle state change.
   */
  func session(_ session: SCSChatSession!,
               didTransitionFrom previous: SCSChatSessionState,
               to current: SCSChatSessionState) {

    NSLog("Chat state changed...")

    switch current {
      case .connecting:
        NSLog("Chat now connecting...")
      case .connected:
        NSLog("Chat connected...")
      // TO DO: Handle other reasons
      default:
        break
      }
  }

  /**
   Delegate method for session stop event.
   */
  func session(_ session: SCSChatSession!, didEnd endEvent: SCSChatSessionEndEvent!) {

    var reason = "Unknown"

    switch endEvent.reason {
      case .agent:
        reason = "The agent has ended the session."
      case .noAgentsAvailable:
        reason = "No agents were available."
      default:
        // TO DO: Handle other reasons
        break
    }

    NSLog("\nChat End Session. Reason: \(reason)")

    // You can access the session ID from the SCSChatSession object
    let sessionId = session.sessionId
  }

  /**
   Delegate method for error conditions.
   */
  func session(_ session: SCSChatSession!, didError error: Error!, fatal: Bool) {
    // TO DO: Handle error condition
    NSLog("Chat error: \(error.localizedDescription)")
  }
}
```
