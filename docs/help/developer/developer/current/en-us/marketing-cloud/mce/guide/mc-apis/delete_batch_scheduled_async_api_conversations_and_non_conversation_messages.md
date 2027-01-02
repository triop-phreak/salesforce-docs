---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7139e24f4779ccf27e2978b43a8bc9495b1b5a6d85ce8c2e571c44c303264d16
title: Batch Delete Scheduled Async API Conversation and Non-Conversation Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/delete_batch_scheduled_async_api_conversations_and_non_conversation_messages.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/delete_batch_scheduled_async_api_conversations_and_non_conversation_messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c504a1c64eb42a196383e51ebf4bfa0fb17c3e357161d1b3c951c450387b3665
products:
  - Marketing Cloud Engagement
---
# Batch Delete Scheduled Async API Conversation and Non-Conversation Messages

To delete scheduled conversations and non-conversation messages in batch, use the ScheduledRequest and ScheduledConversation objects together in the same request. Specify more than one Objects element in the body of the SOAP envelope, and format each like a single deletion request. Use the examples below as guides.

You can make the request synchronously or asynchronously by specifying `synchronous` or `asynchronous` as the request type. Asynchronous requests are queued and processed in the order they arrive. General delays in Async API processing impact an asynchronous deletion request, just like any other asynchronous request.

## Sample SOAP Envelopes

Use these code examples as a guide for creating your own API calls.

### Sample Synchronous Batch Request

```xml
<DeleteRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
  <Options>
    <RequestType>Synchronous</RequestType>
  </Options>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledConversation">
    <ConversationID>ExampleConversationID_1</ConversationID>
  </Objects>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledRequest">
    <RequestID>ExampleRequestID_1</RequestID>
  </Objects>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledRequest">
    <RequestID>ExampleRequestID_2</RequestID>
  </Objects>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledRequest">
    <RequestID>ExampleRequestID_3</RequestID>
  </Objects>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledConversation">
    <ConversationID>ExampleConversationID_2</ConversationID>
  </Objects>
</DeleteRequest>
```

### Sample Synchronous Batch Response

Use the OrdinalID values to match individual Results elements in the response with the corresponding Objects elements in the request. An OrdinalID of zero corresponds with the first Objects element in the request.

```xml
<DeleteResponse xmlns="http://exacttarget.com/wsdl/partnerAPI">
  <Results>
    <StatusCode>OK</StatusCode>
    <StatusMessage>Deleted</StatusMessage>
    <OrdinalID>0</OrdinalID>
  </Results>
  <Results>
    <StatusCode>OK</StatusCode>
    <StatusMessage>Deleted</StatusMessage>
    <OrdinalID>1</OrdinalID>
  </Results>
  <Results>
    <StatusCode>OK</StatusCode>
    <StatusMessage>Deleted</StatusMessage>
    <OrdinalID>2</OrdinalID>
  </Results>
  <Results>
    <StatusCode>OK</StatusCode>
    <StatusMessage>Deleted</StatusMessage>
    <OrdinalID>3</OrdinalID>
  </Results>
  <Results>
    <StatusCode>OK</StatusCode>
    <StatusMessage>Deleted</StatusMessage>
    <OrdinalID>4</OrdinalID>
  </Results>
  <RequestID>676FA9D6-74D5-4982-A336-59CD01683FC1</RequestID>
  <OverallStatus>OK</OverallStatus>
</DeleteResponse>
```

### Sample Asynchronous Batch Request

In this example, the SendResponseTo options RespondWhen and IncludeResults are set to notify the caller during every processing step and to include the results of each deletion in the batch.

```xml
<DeleteRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
  <Options>
    <RequestType>Asynchronous</RequestType>
    <SendResponseTo>
       <ResponseType>HTTPPost</ResponseType>
<ResponseAddress>https://www.examplethecallersdomain.com/example/GDPRDeletionResponse</ResponseAddress>
       <RespondWhen>Always</RespondWhen>
       <IncludeResults>true</IncludeResults>
    </SendResponseTo>
  </Options>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledConversation">
    <ConversationID>ExampleConversationID_1</ConversationID>
  </Objects>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledRequest">
    <RequestID>ExampleRequestID_1</RequestID>
  </Objects>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledRequest">
    <RequestID>ExampleRequestID_2</RequestID>
  </Objects>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledRequest">
    <RequestID>ExampleRequestID_3</RequestID>
  </Objects>
  <Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ScheduledConversation">
    <ConversationID>ExampleConversationID_2</ConversationID>
  </Objects>
</DeleteRequest>
```

## Related Items

- [Callback Handling for Asynchronous Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asynchronous_processing_callback.md)
- [Schedule a User-Initiated Email Send](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/scheduling_a_user_initiated_email_message_send_via_the_web_service_api.md)
- [Schedule an Email Send Definition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/scheduling_an_email_send_definition.md)
