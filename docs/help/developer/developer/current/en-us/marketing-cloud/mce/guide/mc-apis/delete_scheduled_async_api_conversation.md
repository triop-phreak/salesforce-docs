---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 628e483379b2518cb155a2fe0dab235053a6051bbea1c7cbd55de916d19975be
title: Delete Scheduled Async API Conversation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/delete_scheduled_async_api_conversation.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/delete_scheduled_async_api_conversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a92a89f0567e4b3e5f0238eefcda220be6e27e16b2ab91a68fd79c1515a499e
products:
  - Marketing Cloud Engagement
---
# Delete Scheduled Async API Conversation

Use the ScheduledConversation object to delete a scheduled conversation.

You can make the request synchronously or asynchronously by specifying `synchronous` or `asynchronous` as the request type. Asynchronous requests are queued and processed in the order they arrive. General delays in Async API processing impact an asynchronous deletion request, just like any other asynchronous request.

## Deletion Eligibility

You can delete any scheduled conversation as long as it exists in the requesting MID.

## Errors

| Error                                      | Description                                                                                                                            |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| 204 AsyncAPI_Error                         | The conversation can’t be deleted at this time. Try again later. If the error continues to occur, contact Salesforce Customer Support. |
| 220 AsyncAPI_Item_Not_Found                | The conversation can’t be found. Try again later. If the conversation still can’t be found, it doesn’t exist, even in deleted status.  |
| 222 AsyncAPI_Invalid_Status_To_Delete_Item | The conversation can’t be deleted because it is already processed.                                                                     |

## Sample SOAP Request

```xml
<DeleteRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
  <Options>
    <RequestType>Synchronous</RequestType>
  </Options>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledConversation">
    <ConversationID>ExampleConversationID</ConversationID>
  </Objects>
</DeleteRequest>
```

## Related Items

- [Callback Handling for Asynchronous Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asynchronous_processing_callback.md)
- [Schedule a User-Initiated Email Send](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/scheduling_a_user_initiated_email_message_send_via_the_web_service_api.md)
- [Schedule an Email Send Definition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/scheduling_an_email_send_definition.md)
