---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 094cafcec0286e8f40d762a32836bf8e5a5ef4373e91c33333cecacfc2e4acb3
title: Delete Conversation Data with Flow or Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/conversation-data-api/guides/delete-with-flow-and-apex.md
canonical_url: https://developer.salesforce.com/docs/service/conversation-data-api/guide/delete-with-flow-and-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98a0ded4bc4d9a654263cec1b143e3e595be34829043331b4ae90279dc1d77fe
products:
  - Digital Engagement
---
# Delete Conversation Data with Flow or Apex

Call the Conversation Data API delete operations from Salesforce Flow or Apex instead of calling the REST API directly. When you use Flow or Apex, Salesforce handles authentication for you, so you don't need to configure an External Client App or manage access tokens.

Two delete operations are available in both Flow and Apex:

| Operation                                             | Description                                                           |
| ----------------------------------------------------- | --------------------------------------------------------------------- |
| `deleteConversationParticipantsByParticipantEntityId` | Deletes a messaging end user and all of their messaging-related data. |
| `deleteConversationsById`                             | Deletes one or more conversations and their associated data.          |

For the full list of data that each operation deletes, see the [deleteConversationParticipantData](https://developer.salesforce.com/docs/service/conversation-data-api/references/conversation-data-api-reference?meta=deleteConversationParticipantData) and [deleteConversationsById](https://developer.salesforce.com/docs/service/conversation-data-api/references/conversation-data-api-reference?meta=deleteConversationsById) schemas.

Both operations are asynchronous. When the call returns, the data isn't deleted yet. The response has a `202` status and includes `conversationApiLogs` with a `REQUESTED` or `ENQUEUED` status for each requested ID. To confirm that a deletion is complete, query the `ConversationApiLog` records for their final status. See [Query Conversation Data API Logs](https://developer.salesforce.com/docs/service/conversation-data-api/guide/query-logs.md).

## Before You Begin

Enable the Conversation Data API in your org. From Setup, in the Quick Find box, enter `Conversation Service API`, click **Conversation Service API**, and set the toggle to **On**. For more information, see [Get Started with Conversation Data API](https://developer.salesforce.com/docs/service/conversation-data-api/guide/get-started-conversation-data-api.md). Until the API is enabled, the delete actions don't appear in Flow Builder.

## Delete Conversation Data with Flow

Add a delete operation to a flow as a Salesforce API Platform action.

1. In Flow Builder, add an **Action** element.
2. In the **New Action** window, search for and select one of these actions:
   - **Delete Conversation Participants By Participant Entity Id**
   - **Delete Conversations By Id**
3. Enter a label for the action.
4. Set the input values for the action you selected.
   - For **Delete Conversation Participants By Participant Entity Id**:
     - **Participant Entity Id**: A text collection variable that holds the Messaging End User IDs to delete. You can pass up to 50 IDs.
     - **Cascade Level**: `FULL_CASCADE`. This is the only supported value. It deletes all conversation data related to the participant.
   - For **Delete Conversations By Id**:
     - **Conversation Entity Id**: A text collection variable that holds the Conversation IDs to delete. You can pass up to 50 IDs.
5. Connect a fault path from the action so that your flow can handle any errors the delete operation returns. For information about the errors these operations can return, see [Troubleshoot Errors](https://developer.salesforce.com/docs/service/conversation-data-api/guide/troubleshoot-errors.md).

## Delete Conversation Data with Apex

Salesforce generates the `ConversationApi.ConversationDelete` class so that you can call the delete operations from Apex. Each operation has a corresponding request and response type.

To delete a messaging end user and their data, use `deleteConversationParticipantsByParticipantEntityId`.

```apex
ConversationApi.ConversationDelete conv = new ConversationApi.ConversationDelete();

ConversationApi.ConversationDelete.deleteConversationParticipantsByParticipantEntityId_Request request =
    new ConversationApi.ConversationDelete.deleteConversationParticipantsByParticipantEntityId_Request();
request.participantEntityId = new List<String>{ '0PAJS000001Y5Ud4AK', '0PAJS000001YD2S4AW', '0PAJS000001Y4744AC' };
request.cascadeLevel = 'FULL_CASCADE';

ConversationApi.ConversationDelete.deleteConversationParticipantsByParticipantEntityId_Response response =
    conv.deleteConversationParticipantsByParticipantEntityId(request);
```

To delete one or more conversations, use `deleteConversationsById`.

```apex
ConversationApi.ConversationDelete conv = new ConversationApi.ConversationDelete();

ConversationApi.ConversationDelete.deleteConversationsById_Request request =
    new ConversationApi.ConversationDelete.deleteConversationsById_Request();
request.conversationEntityId = new List<String>{ '0dw9R000000ZXYmQAO', '0dw9R000000ZXYrQAO', '0dw9R000000ZXYwQAO' };

ConversationApi.ConversationDelete.deleteConversationsById_Response response =
    conv.deleteConversationsById(request);
```

The `deleteConversationParticipantsByParticipantEntityId_Request` type also supports the optional `forceCloseSessions` field. If `forceCloseSessions` is `false` or omitted, the deletion fails when a participant has an open messaging session. Set it to `true` to automatically close any open sessions before the deletion proceeds.

```apex
request.forceCloseSessions = true;
```

For details about the errors the delete operations can return, see [Troubleshoot Errors](https://developer.salesforce.com/docs/service/conversation-data-api/guide/troubleshoot-errors.md) and the [deleteConversationParticipantData](https://developer.salesforce.com/docs/service/conversation-data-api/references/conversation-data-api-reference?meta=deleteConversationParticipantData) schema.
