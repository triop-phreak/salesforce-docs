---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f5f2b6f18261993811ba06241071554bfa54c741167f973eac06214aaa5113a
title: Answer a Question With Choices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/api/v5/continue-answer-a-question-with-choices-v5.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/continue-answer-a-question-with-choices-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 628c084922f90ae052e187a09b306b57fbf67eb8bd8c253bdfcfe782d4f65bd8
products:
  - Salesforce Platform
---
# Answer a Question With Choices

Now let’s get the bot to respond to the customer with a question. A bot can send questions with a selection of answers to choose from. The customer then selects the answer by clicking it in the widget or by typing it as a text message. The widget type, which is either `buttons` or `menu`, determines the look of the answers in the client. This response has the `choices` message type. The `messages` object in this response payload has the ChoicesResponseMessage schema in the API reference doc.

In this example, the bot asks what language (English, Spanish, or Japanese) the customer wants to communicate in.

```json
{
    "botVersion": "0X9RM0000004FhS0AU",
    "messages": [
        {
            "id": "cc0ef743-0065-45f9-b6d2-8d3ea48d1b91",
            "schedule": {
                "responseDelayMilliseconds": 1200
            },
            "type": "text",
            "text": "What language do you prefer to speak to me in?"
        },
        {
            "id": "5e3c4057-66ff-4b77-b72a-f2f3debb78af",
            "schedule": {
                "responseDelayMilliseconds": 1200
            },
            "type": "choices",
            "widget": "buttons",
            "choices": [
                {
                    "label": "English",
                    "alias": "1",
                    "id": "ec5a5d48-3b79-40c3-b8df-3aa7c7d2acd2"
                },
                {
                    "label": "Español",
                    "alias": "2",
                    "id": "5c647b63-35f0-4059-ac41-e8cd91c2d108"
                },
                {
                    "label": "日本語",
                    "alias": "3",
                    "id": "03e399f2-8c3a-47c2-ab9b-d3f8392026b2"
                }
            ]
        }
    ],
    "processedSequenceIds": [1],
    "_links": {
        "self": {
            "href": "https://<HOST-URL>/<version>/sessions/:sessionId/messages"
        }
    }
}
```

Let’s say the customer answers by clicking the “Spanish” button. In this case, the request uses the `choice` message type.

```json
{
    "message": {
        "sequenceId": 2,
        "type": "choice",
        "choiceId": "5c647b63-35f0-4059-ac41-e8cd91c2d108",
        "inReplyToMessageId": "5e3c4057-66ff-4b77-b72a-f2f3debb78af"
    }
}
```

When the customer answers by clicking a button, the request contains either the `choiceId` or `choiceIndex` of the answer.

If the customer types an answer, use the `text` message type in the request body. If a valid answer isn’t provided to the choice question, the bot sends the question again. Here’s an example of a customer that types “Español” as their answer.

```json
{
    "message": {
        "sequenceId": 2,
        "type": "text",
        "text": "Español",
        "inReplyToMessageId": "5e3c4057-66ff-4b77-b72a-f2f3debb78af"
    }
}
```
