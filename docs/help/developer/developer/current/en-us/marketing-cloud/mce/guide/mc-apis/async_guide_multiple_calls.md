---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5991c04793ae75d94b6634f550f273f2e22813dd8dd1624be849a68ac549f5d1
title: Identify Multiple Calls Using CreateOptions and ConversationID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/async_guide_multiple_calls.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/async_guide_multiple_calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a3610e8ef49a1e28c974a4898f8cda4b59240a5c58d0cf4f579bbe7e3430f2e
products:
  - Marketing Cloud Engagement
---
# Identify Multiple Calls Using CreateOptions and ConversationID

A request can have an external unique identifier, typically the ConversationID. If you don't specify a ConversationID, include the RequestID. The API processes the calls in the order specified.

## C# Example



```csharp
CreateOptions co = new CreateOptions();
co.CallsInConversation = 3;
co.CallsInConversationSpecified = true;
co.ConversationID = "1234567";
co.SequenceCode = 1;
co.SequenceCodeSpecified = true;
co.RequestType = RequestType.Asynchronous;
co.RequestTypeSpecified = true;
CreateResult[] results = integrationFramework.Create(co, new APIObject[] { ts }, out requestID, out status);
```

## SOAP Envelope



```xml
<soap:Body>
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
        <Options>
            <RequestType>Asynchronous</RequestType>
            <ConversationID>1234567</ConversationID>
        </Options>
...
```
