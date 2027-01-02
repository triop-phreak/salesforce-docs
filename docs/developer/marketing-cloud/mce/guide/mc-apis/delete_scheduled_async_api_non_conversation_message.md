---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65c5eac138a828f5752db38f51405b2c96d32b655c51a31a21f3bd7f60971810
title: Delete Scheduled Async API Non-Conversation Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/delete_scheduled_async_api_non_conversation_message.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/delete_scheduled_async_api_non_conversation_message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b694fb6aabb1de22f36a80907c6359ce9e3ff1414f2dfa117c86282aa0ee49da
products:
  - Marketing Cloud Engagement
---
# Delete Scheduled Async API Non-Conversation Message

Use the ScheduledRequest object to delete a scheduled message that isn’t part of a conversation.

You can make the request synchronously or asynchronously by specifying `synchronous` or `asynchronous` as the request type. Asynchronous requests are queued and processed in the order they arrive.

## Deletion Eligibility

You can delete any scheduled non-conversation message as long as the queued message’s scheduled time is fewer than 60 minutes from the time that the deletion request is made, if made synchronously, or processed, if made asynchronously.

## Errors

Retry the deletion request until you receive a success response.

| Error                       | Description                                                                                                                                        |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 204 AsyncAPI_Error          | The non-conversation message can’t be deleted at this time. Try again later. If the error continues to occur, contact Salesforce Customer Support. |
| 220 AsyncAPI_Item_Not_Found | The non-conversation message can’t be found. Try again later. If the error continues to occur, contact Salesforce Customer Support.                |

## Sample SOAP Request

    <DeleteRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options>
        <RequestType>Synchronous</RequestType>
      </Options>
      <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledRequest">
        <RequestID>ExampleRequestID</RequestID>
      </Objects>
    </DeleteRequest>

## Related Items

- [Callback Handling for Asynchronous Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asynchronous_processing_callback.md)
- [Schedule a User-Initiated Email Send](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/scheduling_a_user_initiated_email_message_send_via_the_web_service_api.md)
- [Schedule an Email Send Definition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/scheduling_an_email_send_definition.md)
