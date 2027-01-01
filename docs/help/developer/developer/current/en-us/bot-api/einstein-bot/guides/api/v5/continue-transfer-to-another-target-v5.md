---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6467126fa7a06c97a9532a86f2fb9edf0a1aa13fd9d7fc2f502353999702cf09
title: Transfer the Bot Session to Another Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/api/v5/continue-transfer-to-another-target-v5.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/continue-transfer-to-another-target-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c65e6703767b7a45b391f63fa39665b406f11377282716d279a3120b9aee7f30
products:
  - Salesforce Platform
---
# Transfer the Bot Session to Another Target

If the bot can’t process an incoming request because of but not limited to an error or exception, it can respond with an escalation message. An escalation message is a transfer request from the bot to a different bot, agent, agent queue, Salesforce skill, or Salesforce flow.

Here’s an example of a customer being transferred to an agent queue. The `messages` array in this response body has the `escalate` message type. The `QUEUE_ID` is a UUID of the queue target set up by the Salesforce admin.

```json
{
  "botVersion": "0X9RM0000004FhS0AU",
  "messages": [
    {
      "id": "cbdbdc58-1d46-4fc0-9689-465042eaccf4",
      "schedule": {
        "responseDelayMilliseconds": 1200
      },
      "type": "escalate",
      "targets": [
        {
          "type": "Salesforce:Core:Queue:Id",
          "value": "QUEUE_ID"
        }
      ]
    }
  ],
  "processedSequenceIds": [2],
  "_links": {
    "self": {
      "href": "https://<HOST-URL>/<version>/sessions/:sessionId/messages"
    }
  }
}
```

The API itself doesn’t route the bot session to another target. The API only responds with an array of `target` objects configured by the bot-admin. The client is responsible for transferring the session to one of the targets after receiving an escalation message from the bot. After the client routes the session to another target, the client must send back a transfer success or transfer failed message to the bot.

Let’s consider a “bot to support agent” escalation example. In this example, the Salesforce admin has set up an Omni-Channel queue called “Customer Support Queue”. This queue accepts standard Salesforce [Case object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm) records, and support agents can pick up the cases from the queue.

Now, the bot responds to the client with an `escalate` message type with the `value` of the `targets` object set to the corresponding UUID of the “Customer Support Queue”. The client can then call a standard Salesforce API to create a case record with the `OwnerId` field set to the “Customer Support Queue” UUID. Here’s an example code of how to create this case record.

```json
URI : /services/data/<force version>/sobjects/Case
Operation: POST
Body: {
    "ContactId": "0031x000004fM4DABK",
    "AccountId": "0013x0000040qL4AAI",
    "OwnerId": "5c647b63-35f1-4069-ac43-e9cd91c2d108",
    "Type": "Email Delivery",
    "Status": "New",
    "Reason": "Email delivery failure",
    "Origin": "WebChat",
    "Subject": "Follow up case for Einstein Bots Customer: 0040x000009fM2DABM",
    "Priority": "Medium",
    "Description": "Follow up with the customer to see why their email delivery failed",
    "Comments": null
}
```

The case record is then added to the support agent queue, and the Omni-Channel queuing system handles the rest.

If the client successfully creates a case record and adds it to the support agent queue, the client must send a transfer success message to the bot, as described in the next section. If it fails, the client must send a transfer failed message to the bot. The client can then [End a Session](https://developer.salesforce.com/docs/service/einstein-bot-api/guide/end-a-session-v5.md).

## Send a Transfer Success Message to the Bot

Here’s an example where the client sends a transfer success message to the bot. The message type is `transferSucceeded`.

```json
{
  "message": {
    "sequenceId": 3,
    "type": "transferSucceeded",
    "inReplyToMessageId": "cbdbdc58-1d46-4fc0-9689-465042eaccf4"
  }
}
```

## Send a Transfer Failed Message to the Bot

If the bot sends an escalation message, but the client isn’t able to transfer to the directed source, the client must send a transfer failed message to the bot.

Here’s an example of a transfer failed message. The message type is `transferFailed`.

```json
{
  "message": {
    "sequenceId": 3,
    "type": "transferFailed",
    "inReplyToMessageId": "cbdbdc58-1d46-4fc0-9689-465042eaccf4",
    "reason": "Either of NoAgentAvailable or Error",
    "description": "Optional: human-readable description of why the transfer failed"
  }
}
```

If the transfer fails, the bot moves to the **No Agent** dialog. You can configure this dialog to route the customer to a different transfer target, a different dialogue, or other options. See [Understanding System Bot Dialogs](https://help.salesforce.com/s/articleView?id=service.bots_service_system_bot_dialog.htm&type=5).
