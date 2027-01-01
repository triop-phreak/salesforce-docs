---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a42567c6615953f7e582518537d20ac93f549f790108ce7b97304135342c5a32
title: Secure Coding PostMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/secure-coding/guides/secure-coding/secure-coding-postmessage.md
canonical_url: https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-postmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30e441a205f89091a693f5d3190d0abef451773e4628b24444834e4addf1a008
products:
  - Security
---

# Secure Coding PostMessage

## Secure Post Message

Browser’s Same Origin Policy (SOP) prevents different origins from accessing each other’s data. *window.postMessage* API was thus introduced in HTML5 to enable data exchange between the different origins intending to communicate with each other.

*window.postMessage* provides a communication bridge, and it is the developer’s responsibility to keep the bridge secure and use the API securely. There are two aspects to postMessage based message exchange, viz, sending and receiving. We will now look at it from sender’s and recipient’s perspective.

**Sender**

A postMessage invocation syntax looks something like

```html
otherWindow.postMessage(message, targetOrigin);

```

A secure postMessage invocation example to send a message to another domain is provided below:

```html
 
window.postMessage("This is a message", "https://www.salesforce.com")

```

In the code example above, the sender has access to the window object for the intended recipient. There are various mechanisms by which the sender can get the javascript handle to a target window, so we will skip that.

-   "This is a message" is the actual message that is sent to the recipient window. It can be any object and not just a string message.
-   "[https://salesforce.com](https://salesforce.com/)" is the target domain to which the message must be delivered. If the recipient window has navigated to a different domain, the browser will discard the message and not deliver it, ensuring confidentiality of the information.

You can also specify "\*" as the target domain name if you want to send your message to any domain on the target window. That is an insecure use of postMessage API and must be avoided. If the target window navigates to a new origin, your message may end up being delivered to a malicious domain resulting in information leakage.

It is important to always specify the precise target origin while sending postMessage(s). You can also use '/' as target origin if you want the receiving origin to be the same as the sending origin.

**Receiver**

Since any origin can send messages to your window and message handlers, it is recommended to accept messages only from domains on an allowlist. Failure to check source origin can result in cross site scripting, information leakage or denial of service attacks on your application. It is also recommended to validate the format of incoming data prior to processing. Always assume that the received messages are malicious and program defensively.

An example secure implementation to process incoming messages may look as follows:

```html
window.addEventListener("message", processMessages);
 function processMessages(event) {
    var sendingOrigin = event.origin || event.originalEvent.origin; 
    if (origin !== "https://www.salesforce.com") 
    //check source of the incoming message
    // ignore message or throw error
    if(isIncomingDataValid(event.data)) { 
    //isIncomingDataValid is a custom function to validate data format
    // do something
    } else {
    // ignore message or throw error
    }
 }
```

**To summarize** postMessage API is a powerful developer tool and must be used with caution. General guidelines for its use are:

-   While sending messages

    -   Provide a specific destination origin unless there is a need to broadcast your message to all domains

-   While receiving messages

    -   Setup event listeners only when expecting messages from other windows.
    -   Always check the source origin against a list of allowed origins.
    -   Ensure that the data received is in the expected format. Only interpret the received message as data. Don’t evaluate it as code.
    -   Reply only to trusted origins

**References:**

-   [whatwg.org web messaging](https://html.spec.whatwg.org/multipage/comms.html#web-messaging)
-   [Mozilla developer](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage)

