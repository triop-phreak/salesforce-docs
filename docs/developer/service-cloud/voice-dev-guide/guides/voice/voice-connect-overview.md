---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b00c9d686affad3606b42aef90afcab26295b18604b566b31073b6e402bd5b8a
title: Upload or Update Transcripts with Connect REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-connect-overview.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-connect-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f9b97493d56ad6664fefe853721010923039622304c428f4014479eaacad154
products:
  - Service Cloud Voice
---

# Upload or Update Transcripts with Connect REST API

Use Connect REST API to upload and update transcripts for voice calls. This functionality can also be used for redacting content in transcripts.

These [Connect API resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversations.htm) provide programmatic access to voice transcripts (also called “conversation entries”) so that customers can build custom solutions with voice transcripts.

- /connect/conversations/upload (GET)

    - : [Get the status of conversation uploads.](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversations_upload.htm)

- /connect/conversations/upload (POST)

    - : [Upload bulk conversations.](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversations_upload.htm)

- /connect/conversation/_conversationIdentifier_/entries (GET)

    - : [Get conversation entries.](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversation_entries.htm)

- /connect/conversation/_conversationIdentifier_/entries (PATCH)

    - : [Update conversation entries.](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversation_entries.htm)

## Usage Example

This example describes how to perform bulk upload of transcripts to a voice call after the conversation. The bulk upload API call preserves the order of transcripts (conversation entries) as they appear in the uploaded payload file, but it doesn’t sort or reorder entries based on timestamps.

1.  Retrieve the VoiceCall ID for a conversation.

    In order to perform the subsequent steps, you must get the [VoiceCall](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm) record ID.

    ![VoiceCall ID](https://developer.salesforce.com/media/voice-dev-guide/voice_call_id.png)

2.  Using the VoiceCall ID, retrieve the [Conversation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversation.htm) record and the [ConversationParticipant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationparticipant.htm) records.

    Using [SOQL](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_sosl_intro.htm), you can query for the [Conversation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversation.htm) ID. For example:

    ```soql
    SELECT ConversationId FROM VoiceCall WHERE Id = '0LMRM000000HU8a4AG'
    ```

    With the [Conversation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversation.htm) ID, you can query for additional fields on the [Conversation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversation.htm) record. For example:

    ```soql
    SELECT ConversationChannelId,ConversationIdentifier,CreatedById,CreatedDate,EndTime,Id,IsDeleted,LastModifiedById,LastModifiedDate,Name,StartTime 
           FROM Conversation WHERE Id = '0dwRMR000003M5pYAE'
    ```

    You can also get information about the [ConversationParticipant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationparticipant.htm) records. For example:

    ```soql
    SELECT AppType,ConversationId,CreatedById,CreatedDate,Id,IsDeleted,JoinedTime,LastActiveTime,LastModifiedById,LastModifiedDate,LeftTime,Name,ParticipantContext,ParticipantDisplayName,ParticipantEntityId,ParticipantKey,ParticipantRole
           FROM ConversationParticipant WHERE ConversationId = '0dwRMR000003M5pYAE'
    ```

    Values returned from this SOQL call are used in the subsequent upload API POST payload. Specifically:

    -   `AppType` in the SOQL call is used for the “appType” value in the payload. For API version 52.0 and later, refer to the **AppType to appType Mapping** table.
    -   `ParticipantRole` is used for the “role” value. For API version 52.0 and later, refer to the **ParticipantRole to role Mapping** table.
    -   `ParticipantKey` is used for the “subject” value.
    |AppType Value in SOQL|appType Value in Payload|
    |---------------------|------------------------|
    |bmapi|BMAPI|
    |live_message|LIVE_MESSAGE|
    |chatbot|CHATBOT|
    |messaging|MESSAGING|
    |perftool|PERFTOOL|
    |agent|AGENT|
    |telephony_integration|TELEPHONY_INTEGRATION|
    |translation|TRANSLATION|
    |iamessage|IAMESSAGE|
    |conversation|CONVERSATION|

    |ParticipantRole Value in SOQL|role Value in Payload|
    |-----------------------------|---------------------|
    |System|SYSTEM|
    |Agent|AGENT|
    |Chatbot|CHATBOT|
    |EndUser|END_USER|
    |Supervisor|SUPERVISOR|
    |Router|ROUTER|

3.  Call the bulk upload API using the desired payload.

    Make a multi-part POST call to the [Connect REST API for uploading conversation data](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversations_upload.htm). For example:

    ```nolang
    POST https://MY_ORG_DOMAIN/services/data/v52.0/connect/conversations/upload
    ```

    To prepare the request, save the payload to a binary file. Use a payload that contains the desired conversation participant info, along with the conversation entries. For example, the following payload sample applies to API version 52.0 and later.

    ```javascript
    {"type": "conversation", "payload": {"conversationId": "ab123456-76d6-4d60-a53d-fb69d800b10c"}}
    {"type": "conversationEntry", "payload": {"conversationId": "ab123456-76d6-4d60-a53d-fb69d800b10c", "id": "1", "clientSentTimestamp": 1610580214000, "clientDuration": 123432, "messageText":"Hello, how can I help you?","sender": {"appType": "AGENT", "subject": "005RM00000225FB","role": "AGENT"},"relatedRecords": ["0LQXXXXXXXXXXXX"] }}
    {"type": "conversationEntry", "payload": {"conversationId": "ab123456-76d6-4d60-a53d-fb69d800b10c", "id": "2", "clientSentTimestamp": 1610580214001, "clientDuration": 123432, "messageText":"I want to return this merchandise. Can you please help?","sender": {"appType": "TELEPHONY_INTEGRATION", "subject": "END_USER","role": "END_USER"},"relatedRecords": ["0LQXXXXXXXXXXXX"]}}
    ```

    Use the following guidance when filling out this payload:

    -   Within each part of the payload, the first object contains the conversation details (1). The latter set of objects contains the conversation entry details (2).

        ![An example payload file with callouts showing the first line contents as 1 and second and third line contents as 2](https://developer.salesforce.com/media/voice-dev-guide/voice_connect_api_payload.png)

    -   The `clientSentTimestamp` must be between `startTimestamp` and `endTimestamp`. Timestamps are specified using the UNIX Epoch time.
    -   `contextParamMap` is used to add contextual information. This parameter is optional.
    -   `appType`, `role`, and `subject` come from the `ConversationParticipant` SOQL call described in the previous step.
    -   `relatedRecords` is the list of object records that are associated with the conversation entry. Valid values for voiceCallIds in the relatedRecords list are 15 characters long.
    -   In the multi-part POST request, the key name (that is, the binary file) must be the `conversationId`. For details, see [Uploading Binary Files](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_input.htm#cc_upload_binary_files) in the Connect REST API Developer Guide.
    To test this operation, save the payload (request body) in a file named `transcript.json`. Use a tool like Postman to execute the request. In the multi-part POST request, make sure the name of the part containing the binary file is the `conversationId`. For Value, select **File** and upload the JSON file with your sample payload.

    ![Postman test of Upload Transcripts API with Body selected and a Key highlighted with a conversationId example](https://developer.salesforce.com/media/voice-dev-guide/voice_connect_api_test.png)

    **note:** Currently, this API only supports existing closed conversations. A previous version of this API required a conversation channel, the start timestamp, and the end timestamp in the conversation object, and it required conversation participant objects. These values are now optional.

    You get the following response when the call is successful.

    ```javascript
    {
        "conversationBulkUploadsResults": [
            {
                "conversationIdentifier": "fc803778-76d6-4d60-a53d-fb69d800b10c",
                "errorDetail": null,
                "status": "SUCCESS",
                "uploadId": "333e7382-ef11-3396-b7c2-156fb6b5f7ad"
            }
        ]
    }
    ```

4.  Check the status of the upload.

    To check the status, perform a GET request to the same resource using the upload IDs.

    ```nolang
    GET https://MY_ORG_DOMAIN/services/data/v51.0/connect/conversations/upload?uploadIds=uploadId1,uploadId2,uploadId3
    ```

    If the upload was successful, you see this type of response.

    ```javascript
    {
        "conversationBulkUploadsResults": [
            {
                "conversationIdentifier": "fc803778-76d6-4d60-a53d-fb69d800b10c",
                "errorDetail": null,
                "status": "SUCCESS",
                "uploadId": "333e7382-ef11-3396-b7c2-156fb6b5f7ad"
            }
        ]
    }
    ```

    If the upload failed, you see this type of response.

    ```javascript
    {
        "conversationBulkUploadStatuses": [
            {
                "conversationId": "fc803778-76d6-4d60-a53d-fb69d800b10c",
                "errorDetail": "Failed to process any conversation entries.",
                "failedEntryCount": 2,
                "failedEntryIds": [
                    "1",
                    "2"
                ],
                "lastUpdatedTimestamp": 1611621077219,
                "status": "FAILED",
                "successEntryCount": 0,
                "uploadId": "333e7382-ef11-3396-b7c2-156fb6b5f7ad"
            }
        ]
    }
    ```


You can get the new conversation entries using an HTTP GET to [/connect/conversation/_conversationIdentifier_/entries](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversation_entries.htm).

