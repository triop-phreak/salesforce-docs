---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e6156404cff033db0841247dc5c7106f9b0133a142fd1e09894aed10c05ddd7
title: MobileConnect Conversation Windows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_conversation_windows.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_conversation_windows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4978a338be3d37bb14ee2521d40c095a35006a2392818dcb36005b06acac96f
description: Use conversation windows to respond to inbound messages that don’t have keywords assigned to them. Use the double opt-in template to opt users in to an SMS campaign. Conversation windows are enforced at the keyword level.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# MobileConnect Conversation Windows

Use conversation windows to respond to inbound messages that don’t have keywords assigned to them. Use the double opt-in template to opt users in to an SMS campaign. Conversation windows are enforced at the keyword level.

If an end user opens a conversation and responds with a valid keyword within the specified time frame, MobileConnect handles the message in one of these ways.

- The message is treated as a mobile-originated response that triggers a Next keyword or as an accepted response if it’s a double opt-in.
- If the keyword response is tied to the keyword that the end user provided, the conversation window supersedes the keyword response message, and the message isn’t deployed.
- If the response contains a global Stop keyword, the global Stop keyword handling supersedes the Next keyword conversation window.

You can open a conversation window after these events.

- The end user sends a mobile-originated message to a Join keyword that’s used by an active double opt-in text responder.
- A QueueMO API call is made that points to a Join keyword that is used by an active double opt-in text responder.
- An outbound message is deployed with a valid Next keyword configured.
- An [AMPscript](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms-create-sms-conversation.html) call is made as part of an outbound SMS message that opens a conversation.

After a conversation window is opened, MobileConnect listens for the response. For a double opt-in template, MobileConnect listens for the acceptance response created as part of the opt-in message. If an invalid response is sent, an error response is returned, and the conversation is closed. For Next keyword, MobileConnect listens for any response and returns the message text associated with the Next keyword. After the Next keyword response is triggered, the conversation is closed.

A message that uses the Text Response template doesn’t create a conversation. A text response message always listens for inbound responses.

- **[Configure a MobileConnect Conversation Window](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_configure_conversation_window.htm&release=264.0.0&type=5)**  
    Configure Conversation Windows to respond to inbound messages that don't have keywords assigned to them.

#### See Also

- [Global STOP Keywords](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_default_stop_keywords.htm&language=en_US)